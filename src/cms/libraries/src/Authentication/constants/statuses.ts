export const AUTH_STATUS = {
    /**
     * This is the status code returned when the authentication is success (permit login)
     */
    STATUS_SUCCESS: 1,

    /**
     * Status to indicate cancellation of authentication (unused)
     */
    STATUS_CANCEL: 2,

    /**
     * This is the status code returned when the authentication failed (prevent login if no success)
     */
    STATUS_FAILURE: 4,

    /**
     * This is the status code returned when the account has expired (prevent login)
     */
    STATUS_EXPIRED: 8,

    /**
     * This is the status code returned when the account has been denied (prevent login)
     */
    STATUS_DENIED: 16,

    /**
     * This is the status code returned when the account doesn't exist (not an error)
     */
    STATUS_UNKNOWN: 32,
};
