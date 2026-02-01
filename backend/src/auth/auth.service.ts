import { ConflictException, Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import bcrypt from "bcryptjs";

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async validateUser(username?: string, password?: string) {
    if (!username || !password) {
      return null;
    }
    const user = await this.prisma.user.findUnique({
      where: { username },
      include: { role: true }
    });
    if (!user) {
      return null;
    }
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return null;
    }
    return user;
  }

  async register(username: string, password: string) {
    const existing = await this.prisma.user.findUnique({ where: { username } });
    if (existing) {
      throw new ConflictException("Username already exists");
    }

    const role = await this.prisma.role.findUnique({ where: { name: "Customer" } });
    const passwordHash = await bcrypt.hash(password, 10);

    return this.prisma.user.create({
      data: {
        username,
        passwordHash,
        roleId: role?.id ?? null
      },
      include: { role: true }
    });
  }
}
