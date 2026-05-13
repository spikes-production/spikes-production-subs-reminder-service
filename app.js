const { authenticate, getExpiringSubscriptions, sendExpirationEmail } = require('./api-utils');

module.exports.handler = async (event) => {
    console.log('Starting Subscription Expiration Checker...');
    const TODAY = new Date();

    try {
        const cookie = await authenticate();
        console.log('Authentication successful, retrieved cookie.');
        const subscriptions = await getExpiringSubscriptions(cookie);
        
        console.log(`Found ${subscriptions.length} potential subscriptions to check.`);

       for (const sub of subscriptions) {
            const renewalDate = new Date(Number(sub.renewal_date)); 
            
            console.log(`Renewal Date is: ${renewalDate.toISOString()}`);
            console.log(`Today's Date is: ${TODAY.toISOString()}`);

            const diffInTime = renewalDate.getTime() - TODAY.getTime();
            
            const diffInDays = Math.round(diffInTime / (1000 * 3600 * 24));

            console.log(`Checking sub for User ${sub.user_id}, Title ${sub.title_id}: Renewal in ${diffInDays} days.`);

            if (diffInDays === 3) {
                console.log(`Matching criteria: User ${sub.user_id} for Title ${sub.title_id}. Sending email.`);
                try {
                    await sendExpirationEmail(cookie, sub.user_id, sub.title_id, sub.id);
                } catch (emailError) {
                    console.error(`Failed to send email for user ${sub.user_id}:`, emailError.message);
                }
            }
        }

        return { statusCode: 200, body: 'Process completed successfully' };
    } catch (error) {
        console.error('Error in execution:', error);
        throw error;
    }
};