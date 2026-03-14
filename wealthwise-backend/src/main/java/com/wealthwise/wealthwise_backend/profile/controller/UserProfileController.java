package com.wealthwise.wealthwise_backend.profile.controller;

import com.wealthwise.wealthwise_backend.profile.entity.UserProfile;
import com.wealthwise.wealthwise_backend.profile.service.UserProfileService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "http://localhost:5173")   // React frontend URL
public class UserProfileController {

    @Autowired
    private UserProfileService userProfileService;


    // GET profile by userId
    @GetMapping("/{userId}")
    public UserProfile getProfile(@PathVariable int userId) {
        return userProfileService.getProfileByUserId(userId);
    }


    // UPDATE profile
    @PutMapping("/update")
    public UserProfile updateProfile(@RequestBody UserProfile profile) {
        return userProfileService.updateProfile(profile);
    }

}