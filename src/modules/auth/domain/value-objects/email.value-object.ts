export class Email {
    readonly email: string;

    private constructor(email: string) {
        this.email = email;
    }

    static create(email: string): Email {
        if (!this.isValid(email)) {
            throw new Error("L'adresse email n'est pas valide.");
        }
        return new Email(email);
    }

    static isValid(email: string): boolean {
        if (email.includes(' ')) {
            return false;
        }
        return true;
    }
}