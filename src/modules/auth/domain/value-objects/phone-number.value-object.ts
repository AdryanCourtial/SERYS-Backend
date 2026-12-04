export class PhoneNumber {
    readonly phoneNumber: string;

    private constructor(phoneNumber: string) {
        this.phoneNumber = phoneNumber;
    }

    static create(phoneNumber: string): PhoneNumber {
        if (!this.isValid(phoneNumber)) {
            throw new Error("Le numéro de téléphone n'est pas valide.");
        }
        return new PhoneNumber(phoneNumber);
    }

    static isValid(phoneNumber: string): boolean {
        if (phoneNumber.includes(' ')) {
            return false;
        }
        return true;
    }
}