import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { prisma } from "../db";
import { signInUser } from "../services/auth";

// configure passport
passport.use(
  new LocalStrategy(async function (username: string, password: string, done: any) {
    const result = await signInUser({email: username, password})
    if (result.status !== 200) return done(null, false)
    const user = result.data as {
      username: string;
      id: string;
      email: string;
  }
    return done(null, {user: user?.username, id: user.id})
  })
);

passport.serializeUser((user: any, done) => {
    done(null, user);
});

passport.deserializeUser(async(_user: any, done) => {
    let user = await prisma.user.findFirst({ where: { id: _user.id }})
    // maybe check if user is blocked or suspended?
    if(!user) return done(null, false)
    done(null, {user: user.username, id: user.id});
});

export default passport