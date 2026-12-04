export interface UserRepository {
    findById(id: number): Promise<User | null>
}