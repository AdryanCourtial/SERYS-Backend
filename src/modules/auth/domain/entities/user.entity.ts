import { Email } from "../value-objects/email.value-object.js";
import { PhoneNumber } from "../value-objects/phone-number.value-object.js";
import { Username } from "../value-objects/username.value-object.js";

export class User {
    readonly id: number;
    readonly username: Username;
    readonly email?: Email;
    readonly phoneNumber?: PhoneNumber;
    readonly discordId: string;

    constructor(id: number, username: Username, discordId: string, email?: Email, phoneNumber?: PhoneNumber) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.discordId = discordId;
    }
}