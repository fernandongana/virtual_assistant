export const auth = {
    jwt: {
        secret: (process.env.JWT_SECRET || "default-secret") as string,
        expiresIn: (process.env.JWT_EXPIRES_IN || "1d") as string
    }
};