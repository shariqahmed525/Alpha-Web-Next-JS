'use client';

import { signIn } from "next-auth/react";


const LoginButton = () =>
  <div onClick={() => signIn('google')} className="p-4 border border-white cursor-pointer">login with google</div>


export default LoginButton
