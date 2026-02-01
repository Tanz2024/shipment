import { Body, Controller, Post, UnauthorizedException } from "@nestjs/common";
import { AuthService } from "./auth.service";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  async login(@Body() body: { username?: string; password?: string }) {
    const user = await this.authService.validateUser(body.username, body.password);
    if (!user) {
      throw new UnauthorizedException("Invalid credentials");
    }
    return {
      ok: true,
      user: {
        username: user.username,
        role: user.role?.name ?? "Customer"
      }
    };
  }

  @Post("register")
  async register(@Body() body: { username?: string; password?: string }) {
    if (!body.username || !body.password) {
      throw new UnauthorizedException("Missing username or password");
    }
    const user = await this.authService.register(body.username, body.password);
    return {
      ok: true,
      user: {
        username: user.username,
        role: user.role?.name ?? "Customer"
      }
    };
  }
}
