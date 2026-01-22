export type JwtPayload = {
    sub: string;
    email: string;
    role: string;
    orgId?: string;
};

export type JwtPayloadWithRt = JwtPayload & { refreshToken: string };

export type Tokens = {
    access_token: string;
    refresh_token: string;
};
