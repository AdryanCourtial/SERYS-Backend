export class Username {
    readonly username: string;

    private constructor(username: string) {
        this.username = username;
    }

    static create(username: string): Username {
        if (!this.isValid(username)) {
            throw new Error("Le nom d'utilisateur ne doit pas contenir d'espaces.");
        }
        return new Username(username);
    }

    static isValid(username: string): boolean {
        if (username.includes(' ')) {
            return false;
        }
        return true;
    }
}