import * as CryptoJS from "crypto-js";

export const encrypta = (dato: string): any => {
  const secret: string = `quhvE9vM7lrRZVxZx2ZHnGx2ZfbGmSVlvYyWgOWgcYr5y9PerF3MFMYX3WcgOylr9Y95X935YyXkgWAvM7lhEphpC9v3ryX3oOcdOWcF5lep9r9rYr9Y5395YykXXyXYy5kYy53Yr9vM3vMykY3vyYlcOdWcOlcEpEv9lYM5y7Yy
    `;
  const keySize = 256;
  const ivSize = 128;
  const iterations = 100;

  const salt = CryptoJS.lib.WordArray.random(128 / 8);

  const key = CryptoJS.PBKDF2(secret, salt, {
    keySize: keySize / 32,
    iterations: iterations,
  });

  const iv = CryptoJS.lib.WordArray.random(128 / 8);

  const encrypted = CryptoJS.AES.encrypt(dato, key, {
    iv: iv,
    padding: CryptoJS.pad.Pkcs7,
    mode: CryptoJS.mode.CBC,
  });

  // salt, iv will be hex 32 in length
  // append them to the ciphertext for use  in decryption
  const transitmessage = salt.toString() + iv.toString() + encrypted.toString();
  return transitmessage;
};

export const dencrypta = (dato: any): any => {
  const secret: string = `quhvE9vM7lrRZVxZx2ZHnGx2ZfbGmSVlvYyWgOWgcYr5y9PerF3MFMYX3WcgOylr9Y95X935YyXkgWAvM7lhEphpC9v3ryX3oOcdOWcF5lep9r9rYr9Y5395YykXXyXYy5kYy53Yr9vM3vMykY3vyYlcOdWcOlcEpEv9lYM5y7Yy
    `;
  const keySize = 256;
  const ivSize = 128;
  const iterations = 100;

  const salt = CryptoJS.enc.Hex.parse(dato.substr(0, 32));
  const iv = CryptoJS.enc.Hex.parse(dato.substr(32, 32));
  const encrypted = dato.substring(64);

  const key = CryptoJS.PBKDF2(secret, salt, {
    keySize: keySize / 32,
    iterations: iterations,
  });

  const decrypted = CryptoJS.AES.decrypt(encrypted, key, {
    iv: iv,
    padding: CryptoJS.pad.Pkcs7,
    mode: CryptoJS.mode.CBC,
  });
  return decrypted.toString(CryptoJS.enc.Utf8);
};

//https://www.anycodings.com/1questions/834997/encrypt-the-string-in-typescript-and-decrypt-in-c-using-advanced-encryption-standard-algorithmaes
