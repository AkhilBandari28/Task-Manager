package com.devinfotech.TaskManagerApplication.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.devinfotech.TaskManagerApplication.entity.Task;

public interface TaskRepository extends JpaRepository<Task, Long> {
	
}
