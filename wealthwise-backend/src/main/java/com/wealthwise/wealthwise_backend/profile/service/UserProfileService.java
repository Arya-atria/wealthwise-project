package com.wealthwise.wealthwise_backend.profile.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.wealthwise.wealthwise_backend.profile.entity.UserProfile;
import com.wealthwise.wealthwise_backend.profile.repository.UserProfileRepository;

@Service
public class UserProfileService {

    @Autowired
    private UserProfileRepository repository;

    public UserProfile getProfile(Long userId) {
        return repository.findByUserId(userId);
    }

    public UserProfile updateProfile(UserProfile profile) {
        return repository.save(profile);
    }

	public UserProfile getProfileByUserId(int userId) {
		// TODO Auto-generated method stub
		return null;
	}
}