import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

admin.initializeApp();

export const onNewMessage = functions.firestore
  .document('spaces/{spaceId}/messages/{messageId}')
  .onCreate(async (snapshot, context) => {
    const message = snapshot.data();
    const spaceId = context.params.spaceId;

    const spaceDoc = await admin.firestore().collection('spaces').doc(spaceId).get();
    const spaceData = spaceDoc.data();

    if (!spaceData) return;

    // Determine recipient
    const recipientId = message.senderId === spaceData.creatorId
      ? spaceData.partnerId
      : spaceData.creatorId;

    if (!recipientId) return;

    const userDoc = await admin.firestore().collection('users').doc(recipientId).get();
    const userData = userDoc.data();

    if (userData?.pushToken) {
      const payload = {
        notification: {
          title: `New message from ${message.senderName}`,
          body: message.type === 'text' ? message.text : 'Sent a photo',
        },
        token: userData.pushToken,
      };

      await admin.messaging().send(payload);
    }
  });

export const checkInReminder = functions.pubsub
  .schedule('every 24 hours')
  .onRun(async (context) => {
    const usersSnap = await admin.firestore().collection('users').get();

    usersSnap.forEach(async (doc) => {
      const user = doc.data();
      if (user.pushToken) {
        await admin.messaging().send({
          notification: {
            title: "Thinking of you!",
            body: "Don't forget to check in with your partner today ❤️",
          },
          token: user.pushToken,
        });
      }
    });
  });
