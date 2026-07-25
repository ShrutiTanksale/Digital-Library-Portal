package it.objectmethod.demo.spring.services;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import it.objectmethod.demo.spring.models.UserObject;
import it.objectmethod.demo.spring.repository.UserRepository;

@ExtendWith(MockitoExtension.class)
class UsersServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private JwtService jwtService;

    @InjectMocks
    private UsersService usersService;

    @Test
    void registerStoresHashedPassword() {
        when(userRepository.register("alice")).thenReturn(null);

        UserObject savedUser = usersService.register("alice", "secret123");

        assertNotNull(savedUser);
        assertEquals(PasswordUtils.toMd5("secret123"), savedUser.getPassword());
        verify(userRepository).save(any(UserObject.class));
    }

    @Test
    void loginUsesHashedPasswordForLookup() {
        UserObject user = new UserObject();
        user.setId(1L);
        user.setUsername("alice");
        when(userRepository.login("alice", PasswordUtils.toMd5("secret123"))).thenReturn(user);
        when(jwtService.createJWTToken(user)).thenReturn("token");

        String token = usersService.login("alice", "secret123");

        assertEquals("token", token);
        verify(userRepository).login("alice", PasswordUtils.toMd5("secret123"));
    }
}
