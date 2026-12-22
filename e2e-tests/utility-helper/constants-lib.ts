export class ConstantsLib {
  static readonly SAS_HOF_EMAIL = requiredEnv('SAS_HOF_EMAIL');
  static readonly YES = 'Yes';
  static readonly NO = 'No';
  static readonly APPLY_USING_IPHONE = 'UK ETA app on iPhone';
  static readonly APPLY_ONLINE = 'Online';
  static readonly QUESTION_SCANNING_PASSPORT_CHIP = 'Scanning the chip in my passport';
  static readonly QUESTION_PAYING_FOR_APPLICATION = 'Paying for my application';
  static readonly QUESTION_TEXT = 'Automation Sample question';
  static readonly FULL_NAME = 'HOF Test User';
  static readonly ETA_REFERENCE_NUMBER = '2021-1111-1234-0000';
  static readonly EMPTY_ETA_REFERENCE_NUMBER = '';
  static readonly PASSPORT_NUMBER = '1208297A';
}

function requiredEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`${name} is not configured`);
    }
    return value;
}