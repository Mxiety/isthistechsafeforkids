import type { CheckKey, CheckLabel } from './types';

const UNKNOWN: CheckLabel = { label: 'Unknown', tone: 'unknown', meaning: 'Not enough public information to say yet.' };

/** Allowed labels for each check, in the same words as the tracker's Criteria Key. */
export const CHECK_LABELS: Record<CheckKey, CheckLabel[]> = {
  location: [
    { label: 'Shares Where You Are by Default', tone: 'bad', meaning: 'Other people can see where the child is unless someone turns it off.' },
    { label: 'Not Shared by Default', tone: 'good', meaning: "No one else sees the child's location unless the child chooses to share it (or there's no location feature)." },
    { label: 'Location Sharing In Parent Settings', tone: 'mid', meaning: 'Location sharing exists, and parents can see or switch it off in parent supervision.' },
    UNKNOWN,
  ],
  access: [
    { label: 'Anyone Can Find You', tone: 'bad', meaning: "Strangers can find a minor's profile or content under default settings, or regulators found they can." },
    { label: 'Can Make Account Without Parent', tone: 'warn', meaning: 'A minor can sign up alone, usually by typing a birth date.' },
    { label: 'Can Change Settings Without Parent', tone: 'mid', meaning: 'A parent sets the account up, but the child can change settings or get around them (for example, switching profiles).' },
    { label: 'All Settings Go Through Parent', tone: 'good', icon: 'shield', meaning: 'A child account must be created or linked by a parent, and only that parent can loosen settings.' },
    { label: 'Adult Controlled', tone: 'good', icon: 'shield', meaning: 'Accounts and settings are run by another adult, such as a school, not the parent.' },
    { label: 'No Account Needed', tone: 'good', icon: 'none', meaning: 'There are no accounts or profiles at all.' },
    UNKNOWN,
  ],
  messaging: [
    { label: 'Anyone Can Message You By Default', tone: 'bad', meaning: "People the child doesn't know can send messages or message requests under default settings." },
    { label: 'You Decide Who Messages You', tone: 'mid', meaning: 'By default only people the child accepts (friends, followers, invited people) can message them.' },
    { label: 'Parents Review For Messaging Available', tone: 'good', icon: 'shield', meaning: 'Parents approve contacts or control who can message the child.' },
    { label: 'No Private Messaging', tone: 'good', icon: 'none', meaning: 'Public or filtered chat only: no one can send the child a private message.' },
    { label: 'No Messaging', tone: 'good', icon: 'none', meaning: 'There is no way for people to message each other.' },
    UNKNOWN,
  ],
  parentalControls: [
    { label: 'Parents Control All LAM Settings', tone: 'good', icon: 'shield', meaning: 'Parents can manage Location, Access and Messaging settings for this version.' },
    { label: 'Parents Control Some LAM Settings', tone: 'mid', meaning: "Parent tools exist but miss some of Location, Access or Messaging, are opt-in for the teen, or don't reach this version." },
    { label: 'No Parent Controls', tone: 'bad', meaning: 'No parent tools for this version, even though there are settings that matter.' },
    { label: 'Adult Controlled', tone: 'good', icon: 'shield', meaning: 'Settings are controlled by another adult, such as a school, not the parent.' },
    { label: 'Not Applicable', tone: 'info', icon: 'none', meaning: 'Nothing needs controlling: no accounts, chat, location or purchases.' },
    UNKNOWN,
  ],
};

export function labelFor(check: CheckKey, value: string): CheckLabel | undefined {
  return CHECK_LABELS[check].find((l) => l.label === value);
}
