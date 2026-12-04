import { PrismaService } from "../../../../../shared/infrastructure/database/prisma.service.js";
import { UserRepository } from "../../../application/ports/out/user.repository.js";
import { User } from "../../../domain/entities/user.entity.js";
import { UserMapper } from "../../mappers/user.mapper.js";

export class PrismaUserRepository implements UserRepository {

    constructor(
        private readonly prisma: PrismaService
    ) {}

    async findById(id: number): Promise<User | null> {
        const user = await this.prisma.user.findUnique({
            where: { id },
        });

        if (!user) {
            return null;
        }

        return UserMapper.toDomain(user);
    }
}