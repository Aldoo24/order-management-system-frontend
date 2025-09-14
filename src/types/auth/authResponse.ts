export type LoginResponseType = {
    success: boolean;
    token: string;
    user: {
        id: number,
        name: string,
        email: string,
        role: string,
        email_verified_at: string,
        created_at: string,
        updated_at: string
    }
}