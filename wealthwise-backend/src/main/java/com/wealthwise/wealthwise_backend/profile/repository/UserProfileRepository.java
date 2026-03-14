package com.wealthwise.wealthwise_backend.profile.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.wealthwise.wealthwise_backend.profile.entity.UserProfile;

public interface UserProfileRepository extends JpaRepository<UserProfile, Long> {

    UserProfile findByUserId(Long userId);

}