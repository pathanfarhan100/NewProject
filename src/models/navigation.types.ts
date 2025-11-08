export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  SignUp: undefined;
  AuthenticationCode: {
    email: string;
    action: 'login' | 'register' | 'passwordReset';
  };
  VerifyAccount: {
    email: string;
  };
  RecoveryCode: {
    email: string;
  };
};

export type AppStackParamList = {
  Home: undefined;
};
