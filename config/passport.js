// 1. Import Passport to manage authentication
import passport from "passport";

// 2. Import the GitHub authentication strategy
import { Strategy as GitHubStrategy } from "passport-github2";

// 3. Import the User model to interact with MongoDB
import User from "../models/User.js";

// 4. Configure Passport to use GitHub authentication
passport.use(
    new GitHubStrategy(
        {
            // 4.1 GitHub OAuth application credentials
            clientID: process.env.GITHUB_CLIENT_ID,
            clientSecret: process.env.GITHUB_CLIENT_SECRET,
            callbackURL: process.env.GITHUB_CALLBACK_URL,
        },

        // 4.2 This function runs after GitHub authenticates the user
        async (accessToken, refreshToken, profile, done) => {
            try {
                // 4.3 Check whether this GitHub account already exists
                const existingUser = await User.findOne({
                    githubId: profile.id,
                });

                // 4.4 Return the existing user if found
                if (existingUser) {
                    return done(null, existingUser);
                }

                // 4.5 Get the email address provided by GitHub
                const email = profile.emails?.[0]?.value;

                // 4.6 Check whether GitHub provided an email address
                if (!email) {
                    return done(
                        new Error("GitHub account did not provide an email address.")
                    );
                }

                // 4.7 Create a new user using GitHub profile information
                const newUser = await User.create({
                    githubId: profile.id,
                    username: profile.username,
                    email,
                });

                // 4.8 Return the newly created user
                return done(null, newUser);

            } catch (error) {
                // 4.9 Handle authentication errors
                return done(error);
            }
        }
    )
);

// 5. Export Passport configuration
export default passport;