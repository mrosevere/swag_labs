// Generic password for all users
export const PASSWORD = "secret_sauce";

// Users who can log in. The shop tests run once for each of these.
// locked_out_user is left out: it can never log in, so the login tests cover it.
export const SHOPPER_USERS = [
    "standard_user",
    "problem_user",
    "error_user",
    "visual_user",
    "performance_glitch_user",
];

// Where each user's saved login session is stored.
export const authFile = (username: string) => `playwright/.auth/${username}.json`;