    package com.projet.RentCar.controllers;

    import org.springframework.http.ResponseEntity;
    import org.springframework.web.bind.annotation.PostMapping;
    import org.springframework.web.bind.annotation.RequestBody;
    import org.springframework.web.bind.annotation.RequestMapping;
    import org.springframework.web.bind.annotation.RestController;

    import com.projet.RentCar.controllers.responses.LoginResponse;
    import com.projet.RentCar.dtos.users.LoginUserDto;
    import com.projet.RentCar.dtos.users.RegisterUserDto;
    import com.projet.RentCar.dtos.users.UserInfo;
    import com.projet.RentCar.exceptions.users.InvalidParamsException;
    import com.projet.RentCar.exceptions.users.UsedEmailException;
    import com.projet.RentCar.models.User;
    import com.projet.RentCar.services.AuthenticationService;
    import com.projet.RentCar.services.JwtService;

    import jakarta.validation.Valid;

    @RequestMapping("/auth")
    @RestController
    public class AuthenticationController {
        private final JwtService jwtService;

        private final AuthenticationService authenticationService;

        public AuthenticationController(JwtService jwtService, AuthenticationService authenticationService) {
            this.jwtService = jwtService;
            this.authenticationService = authenticationService;
        }

        @PostMapping("/signup")
        public ResponseEntity<User> register(@Valid @RequestBody RegisterUserDto registerUserDto) throws UsedEmailException {
            User registeredUser = authenticationService.signup(registerUserDto);

            return ResponseEntity.ok(registeredUser);
        }

        @PostMapping("/login")
        public ResponseEntity<LoginResponse> authenticate(@Valid @RequestBody LoginUserDto loginUserDto) throws InvalidParamsException {
            User authenticatedUser = authenticationService.authenticate(loginUserDto);

            String jwtToken = jwtService.generateToken(authenticatedUser);

            LoginResponse loginResponse = new LoginResponse();

            loginResponse.setExpiresIn(jwtService.getExpirationTime());
            loginResponse.setToken(jwtToken);
            loginResponse.setUserInfo(new UserInfo(authenticatedUser.getId(),
                                        authenticatedUser.getName(),
                                        authenticatedUser.getEmail()));

            return ResponseEntity.ok(loginResponse);
        }
    }
