package com.fms.fms_tracking_system.service;

import com.fms.fms_tracking_system.exception.ResourceNotFoundException;
import com.fms.fms_tracking_system.model.User;
import com.fms.fms_tracking_system.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public List<User> getAll() {
        return userRepository.findAll();
    }

    public User getById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + id));
    }

    @Transactional
    public void delete(Long id) {
        User user = getById(id);
        userRepository.delete(user);
    }

    @Transactional
    public User toggleEnabled(Long id) {
        User user = getById(id);
        user.setEnabled(!user.isEnabled());
        return userRepository.save(user);
    }
}