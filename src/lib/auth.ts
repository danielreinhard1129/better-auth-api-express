import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { BASE_URL_WEB } from "../config/env";
import { MailService } from "../modules/mail/mail.service";
import { PrismaService } from "../modules/prisma/prisma.service";
import { admin } from "better-auth/plugins";

export const auth = betterAuth({
  database: prismaAdapter(new PrismaService(), { provider: "postgresql" }),
  trustedOrigins: [BASE_URL_WEB],
  plugins: [admin()],
  emailAndPassword: {
    enabled: true,
    sendResetPassword: async ({ user, token }) => {
      const mailService = new MailService();

      await mailService.sendMail(
        user.email,
        "Reset Password",
        "reset-password",
        { action_url: `${BASE_URL_WEB}/reset-password?token=${token}` }
      );
    },
  },
  socialProviders: {
    google: {
      prompt: "select_account",
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
});
