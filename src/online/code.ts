/** The secret code, for example ROMA-7KQM-3XWP-9HTA. It is the only key to the online data of a player. */

/** 32 signs, so each one holds 5 random bits. I, O, 0, and 1 are missing, because they are easy to mix up. */
export const CODE_SIGNS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
/** 12 signs hold 60 random bits. */
export const CODE_LENGTH = 12;
export const CODE_START = 'ROMA';

const FORM = new RegExp(`^${CODE_START}(-[${CODE_SIGNS}]{4}){3}$`);
export const isCode = (v: unknown): v is string => typeof v === 'string' && FORM.test(v);

const randomSigns = (): string => Array.from(crypto.getRandomValues(new Uint8Array(CODE_LENGTH)), (b) => CODE_SIGNS[b & 31]).join('');
/** Puts 12 signs into the form ROMA-XXXX-XXXX-XXXX. */
export const formCode = (signs: string): string => `${CODE_START}-${signs.slice(0, 4)}-${signs.slice(4, 8)}-${signs.slice(8, 12)}`;
export const makeCode = (): string => formCode(randomSigns());

/** A random text for one device, so that the counts of two devices do not mix. It says nothing about the device. */
const DEVICE = new RegExp(`^[${CODE_SIGNS}]{${CODE_LENGTH}}$`);
export const isDevice = (v: unknown): v is string => typeof v === 'string' && DEVICE.test(v);
export const makeDevice = randomSigns;
