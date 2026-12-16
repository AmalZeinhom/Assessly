export interface RequestEmailChangePayload {
  newEmail: string;
}

export interface ConfirmEmailChangePayload {
  code: string;
}

export type EmailChangeResult =
  | {
      ok: true;
      message: string;
    }
  | {
      ok: false;
      message: string;
    };
