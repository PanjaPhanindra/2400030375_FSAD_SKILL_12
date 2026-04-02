package com.klu.StudentPortal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.klu.StudentPortal.model.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {
}