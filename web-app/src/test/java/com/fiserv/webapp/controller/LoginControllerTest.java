package com.fiserv.webapp.controller;

import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestTemplate;
import org.springframework.ui.Model;
import org.springframework.ui.ConcurrentModel;

import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

class LoginControllerTest {

    @InjectMocks
    private LoginController loginController;

    @Mock
    private RestTemplate restTemplate; // Mocking RestTemplate

    public LoginControllerTest() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testLoginSuccess() {
        // Arrange
        String username = "testUser";
        String password = "testPass";
        String userCheckUrl = "http://localhost:8087/user-service/check-username?username=" + username;
        when(restTemplate.getForObject(userCheckUrl, Boolean.class)).thenReturn(true);

        Model model = new ConcurrentModel();

        // Act
        String viewName = loginController.processLogin(username, password, model);

        // Assert
        assertEquals("person-details", viewName);
        assertNotNull(model.getAttribute("username"));
    }

    @Test
    void testLoginFailure() {
        // Arrange
        String username = "testUser";
        String password = "wrongPass";
        String userCheckUrl = "http://localhost:8087/user-service/check-username?username=" + username;
        when(restTemplate.getForObject(userCheckUrl, Boolean.class)).thenReturn(false);

        Model model = new ConcurrentModel();

        // Act
        String viewName = loginController.processLogin(username, password, model);

        // Assert
        assertEquals("login", viewName);
        assertNotNull(model.getAttribute("error"));
    }
}