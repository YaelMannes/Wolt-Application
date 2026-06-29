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


```markdown
![Screenshot of the empty registration page](images/auth/mobile-register-empty.jpeg)
![Screenshot of the registration page after filling in all required fields](images/auth/mobile-register-filled.jpeg)
```

## Login

After registration, the user can login with username and password.

After a successful login:

- The user is redirected to the home page.
- The user details appear in the application.
- Protected pages become available.
- The token is used for authenticated requests.

```markdown
![Mobile Login](images/auth/mobile-login.jpeg)
```markdown
![Mobile home page for restaurant owner](images/auth/mobile-home-restaurant-owner.jpeg)

![Mobile home page for regular user](images/auth/mobile-home-regular-user.jpeg)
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
![Validation Error](images/auth/validation-error.jpeg)
![Wrong Login](images/auth/wrong-login.jpeg)
```

## Logout

When the user chooses to log out, a confirmation message is displayed.

If the user confirms the action, they are returned to the Login page.

### Screenshot

```markdown
![Logout confirmation](images/auth/logout-confirmation.jpeg)
```

## User Profile

The user can open the profile page and view the saved user details.

Add screenshots:

```markdown
![Mobile User Profile](images/auth/mobile-user-profile.jpeg)
```