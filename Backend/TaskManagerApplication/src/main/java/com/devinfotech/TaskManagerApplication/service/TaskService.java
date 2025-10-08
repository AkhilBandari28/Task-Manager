package com.devinfotech.TaskManagerApplication.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.devinfotech.TaskManagerApplication.entity.Task;
import com.devinfotech.TaskManagerApplication.repository.TaskRepository;

@Service
public class TaskService {

    private final TaskRepository repository;

    public TaskService(TaskRepository repository) {
        this.repository = repository;
    }

    public List<Task> getAllTasks() {
        return repository.findAll();
    }

    public Task createTask(Task task) {
        return repository.save(task);
    }

    public Task updateTask(Long id, Task updatedTask) {
        Task existingTask = repository.findById(id).orElseThrow();
        existingTask.setTitle(updatedTask.getTitle());
        existingTask.setDescription(updatedTask.getDescription());
        existingTask.setStatus(updatedTask.getStatus());
        return repository.save(existingTask);
    }

    public void deleteTask(Long id) {
        repository.deleteById(id);
    }
}
