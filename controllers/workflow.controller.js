import { serve } from "@upstash/workflow/express";
import Subscription from "../models/subscription.model";
import dayjs from "dayjs";

//2:32:36
const REMINDERS = [7, 5, 2, 1]; // Days before renewal to send reminders
export const sendReminder = serve(async () => {
  const { subscriptionId } = useContext.requestPayLoad();
  const subscription = await fetchSubscription(useContext, subscriptionId);

  // Logic to send reminder email to the user
  if (!subscription || subscription.status !== "active") {
    return;
  }
  const renewalDate = dayjs(subscription.renewalDate);

  if (renewalDate.isBefore(dayjs())) {
    console.log(
      `Renewal date has passed for subscription ${subscriptionId}. Stopping workflow.`,
    );
    return;
  }

  for (const daysBefore of REMINDERS) {
    const reminderDate = renewalDate.subtract(daysBefore, "day");
    // renwal date = 22nd feb, reminder date = 15th feb,17th feb, 20th feb 21st feb
    if (reminderDate.isAfter(dayjs())) {
      await sleepUntilReminder(
        context,
        `Reminder ${daysBefore} days before`,
        reminderDate,
      );
      await triggerReminder(context, `Reminder ${daysBefore} days before`);
    }
  }
});

const fetchSubscription = async (context, subscriptionId) => {
  return await context.run("get subscription", () => {
    return Subscription.findById(subscriptionId).populate("user", "name email");
  });
};

const sleepUntilReminder = async (context, lebel, date) => {
  console.log(`Sleeping until ${lebel} reminder date: ${date}`);
  await context.sleepUntil(date.toDate());
};

const triggerReminder = async (context, label) => {
  return await context.run(label, () => {
    console.log(`Triggering ${label} reminder`);

    // Send email,SMS, push notiifcation ...
  });
};
