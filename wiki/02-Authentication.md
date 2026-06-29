# Authentication

This page shows the registration, login and logout flow in the system.

The system supports two user roles:

- Regular user
- Restaurant owner

The user role affects which actions are available in the application.

## Registration

A new user can register from the Register page.

The registration form includes:

- Username
- Password
- Confirm password
- Full name
- Phone
- Address
- Email
- Profile image
- User role

The form checks that all required fields are filled correctly.

Password validation:

- At least 8 characters
- At least one English letter
- At least one number

The confirm password field must match the password.

### Web Client

Add screenshots:

```markdown
![Web Register Empty](images/auth/web-register-empty.png)
![Web Register Filled](images/auth/web-register-filled.png)
```

### Mobile Client

Add screenshots:

```markdown
![Screenshot of the empty registration page](images/auth/mobile-register-empty.png)
![Screenshot of the registration page after filling in all required fields](images/auth/mobile-register-filled.png)
```

## Login

After registration, the user can login with username and password.

After a successful login:

- The user is redirected to the home page.
- The user details appear in the application.
- Protected pages become available.
- The token is used for authenticated requests.

### Web Client

```markdown
![Web Login](images/auth/web-login.png)
![Web Home Logged In](images/auth/web-home-logged-in.png)
```

### Mobile Client

```markdown
![Mobile Login](images/auth/mobile-login.png)
![Mobile Home Logged In](images/auth/mobile-home-logged-in.png)
```

## Validation Examples

The application displays clear error messages when the input is invalid.

Examples:

- Missing required field
- Wrong username or password
- Password is too short
- Password confirmation does not match
- Username already exists

Add screenshots:

```markdown
![Validation Error](images/auth/validation-error.png)
![Wrong Login](images/auth/wrong-login.png)
```

## Logout

When the user logs out:

- The token is removed.
- The user is returned to the login page.
- Protected actions are no longer available.

Add screenshot:

```markdown
![Logout](images/auth/logout.png)
```
