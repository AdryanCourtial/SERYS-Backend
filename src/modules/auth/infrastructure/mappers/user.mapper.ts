import { User as PrismaUser } from "../../../../shared/infrastructure/database/generated/client.js";
import { User } from "../../domain/entities/user.entity.js";
import { Email } from "../../domain/value-objects/email.value-object.js";
import { PhoneNumber } from "../../domain/value-objects/phone-number.value-object.js";
import { Username } from "../../domain/value-objects/username.value-object.js";

export class UserMapper {
    static toDomain(data: PrismaUser): User {
        return new User(
            data.id,
            Username.create(data.username),
            data.discord_id,
            data.email ? Email.create(data.email) : undefined,
            data.phone_number ? PhoneNumber.create(data.phone_number) : undefined
        );
    }

    // static toPersistence(user: User): PrismaUser {
    //     return {
    //         username: user.username,
    //         email: user.email,
    //         phone_number: user.phoneNumber,
    //         discord_id: user.discordId,
    //     }
    // }
}