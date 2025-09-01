import { 
  type User, type InsertUser,
  type Instructor, type InsertInstructor,
  type Category, type InsertCategory,
  type Course, type InsertCourse, type CourseWithDetails,
  type Lesson, type CourseSection,
  type Enrollment, type InsertEnrollment, type EnrollmentWithCourse,
  type UserProgress,
  type ContactMessage, type InsertContactMessage
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Categories
  getCategories(): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Instructors
  getInstructors(): Promise<Instructor[]>;
  getInstructor(id: string): Promise<Instructor | undefined>;
  createInstructor(instructor: InsertInstructor): Promise<Instructor>;

  // Courses
  getCourses(filters?: { category?: string; level?: string; search?: string }): Promise<Course[]>;
  getCourse(id: string): Promise<CourseWithDetails | undefined>;
  getFeaturedCourses(): Promise<Course[]>;
  createCourse(course: InsertCourse): Promise<Course>;

  // Enrollments
  getUserEnrollments(userId: string): Promise<EnrollmentWithCourse[]>;
  enrollUserInCourse(enrollment: InsertEnrollment): Promise<Enrollment>;
  updateEnrollmentProgress(enrollmentId: string, progress: number): Promise<void>;

  // User Progress
  getUserLessonProgress(userId: string, lessonId: string): Promise<UserProgress | undefined>;
  updateUserLessonProgress(userId: string, lessonId: string, completed: boolean): Promise<void>;

  // Contact
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
}

export class MemStorage implements IStorage {
  private users = new Map<string, User>();
  private instructors = new Map<string, Instructor>();
  private categories = new Map<string, Category>();
  private courses = new Map<string, Course>();
  private courseSections = new Map<string, CourseSection>();
  private lessons = new Map<string, Lesson>();
  private enrollments = new Map<string, Enrollment>();
  private userProgress = new Map<string, UserProgress>();
  private contactMessages = new Map<string, ContactMessage>();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Create instructors
    const instructor1: Instructor = {
      id: randomUUID(),
      name: "Sarah Johnson",
      title: "Senior React Developer at Meta",
      bio: "Sarah has 8+ years of experience building large-scale React applications and has taught over 50,000 students worldwide.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100",
      rating: 4.8,
      studentCount: 52340
    };

    const instructor2: Instructor = {
      id: randomUUID(),
      name: "Maria Garcia",
      title: "Marketing Director",
      bio: "Marketing expert with 10+ years helping businesses grow through digital strategies.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100",
      rating: 4.9,
      studentCount: 28500
    };

    const instructor3: Instructor = {
      id: randomUUID(),
      name: "Alex Chen",
      title: "Lead UX Designer",
      bio: "Creative professional with expertise in user-centered design and modern design tools.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100",
      rating: 4.7,
      studentCount: 18200
    };

    this.instructors.set(instructor1.id, instructor1);
    this.instructors.set(instructor2.id, instructor2);
    this.instructors.set(instructor3.id, instructor3);

    // Create categories
    const categories: Category[] = [
      { id: randomUUID(), name: "Programming", icon: "fas fa-code", courseCount: 42 },
      { id: randomUUID(), name: "Business", icon: "fas fa-chart-line", courseCount: 38 },
      { id: randomUUID(), name: "Design", icon: "fas fa-palette", courseCount: 29 },
      { id: randomUUID(), name: "Marketing", icon: "fas fa-bullhorn", courseCount: 31 },
      { id: randomUUID(), name: "Data Science", icon: "fas fa-database", courseCount: 25 },
      { id: randomUUID(), name: "Photography", icon: "fas fa-camera", courseCount: 18 }
    ];

    categories.forEach(cat => this.categories.set(cat.id, cat));

    // Create courses
    const programmingCategory = categories[0];
    const businessCategory = categories[1];
    const designCategory = categories[2];

    const courses: Course[] = [
      {
        id: randomUUID(),
        title: "Complete React Development Bootcamp",
        description: "Master React from basics to advanced concepts. Build real-world projects and land your dream job as a React developer.",
        thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
        price: 89,
        originalPrice: 149,
        rating: 4.8,
        reviewCount: 324,
        studentCount: 2340,
        duration: "12 hours",
        lessonCount: 45,
        level: "Intermediate",
        categoryId: programmingCategory.id,
        instructorId: instructor1.id,
        featured: true
      },
      {
        id: randomUUID(),
        title: "Digital Marketing Mastery",
        description: "Learn proven strategies for SEO, social media, content marketing, and paid advertising to grow your business online.",
        thumbnail: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
        price: 69,
        originalPrice: 119,
        rating: 4.9,
        reviewCount: 156,
        studentCount: 1890,
        duration: "8 hours",
        lessonCount: 32,
        level: "Beginner",
        categoryId: businessCategory.id,
        instructorId: instructor2.id,
        featured: true
      },
      {
        id: randomUUID(),
        title: "UI/UX Design Fundamentals",
        description: "Create beautiful, user-centered designs. Learn design thinking, prototyping, and industry-standard tools.",
        thumbnail: "https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
        price: 99,
        originalPrice: 179,
        rating: 4.7,
        reviewCount: 289,
        studentCount: 3120,
        duration: "15 hours",
        lessonCount: 56,
        level: "Beginner",
        categoryId: designCategory.id,
        instructorId: instructor3.id,
        featured: true
      }
    ];

    courses.forEach(course => this.courses.set(course.id, course));

    // Create course sections and lessons for the React course
    const reactCourse = courses[0];
    const section1: CourseSection = {
      id: randomUUID(),
      title: "Getting Started with React",
      courseId: reactCourse.id,
      lessonCount: 6,
      duration: "2h 15m",
      orderIndex: 1
    };

    const section2: CourseSection = {
      id: randomUUID(),
      title: "React Hooks Deep Dive",
      courseId: reactCourse.id,
      lessonCount: 8,
      duration: "3h 45m",
      orderIndex: 2
    };

    this.courseSections.set(section1.id, section1);
    this.courseSections.set(section2.id, section2);

    // Create lessons for section 1
    const lessons1: Lesson[] = [
      {
        id: randomUUID(),
        title: "Introduction to React Components",
        duration: "8:45",
        courseId: reactCourse.id,
        sectionId: section1.id,
        orderIndex: 1
      },
      {
        id: randomUUID(),
        title: "Setting Up Your Development Environment",
        duration: "12:30",
        courseId: reactCourse.id,
        sectionId: section1.id,
        orderIndex: 2
      }
    ];

    lessons1.forEach(lesson => this.lessons.set(lesson.id, lesson));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { ...insertCategory, id, courseCount: 0 };
    this.categories.set(id, category);
    return category;
  }

  async getInstructors(): Promise<Instructor[]> {
    return Array.from(this.instructors.values());
  }

  async getInstructor(id: string): Promise<Instructor | undefined> {
    return this.instructors.get(id);
  }

  async createInstructor(insertInstructor: InsertInstructor): Promise<Instructor> {
    const id = randomUUID();
    const instructor: Instructor = { ...insertInstructor, id, rating: 0, studentCount: 0 };
    this.instructors.set(id, instructor);
    return instructor;
  }

  async getCourses(filters?: { category?: string; level?: string; search?: string }): Promise<Course[]> {
    let courses = Array.from(this.courses.values());

    if (filters?.category) {
      courses = courses.filter(course => course.categoryId === filters.category);
    }

    if (filters?.level) {
      courses = courses.filter(course => course.level === filters.level);
    }

    if (filters?.search) {
      const searchLower = filters.search.toLowerCase();
      courses = courses.filter(course => 
        course.title.toLowerCase().includes(searchLower) ||
        course.description.toLowerCase().includes(searchLower)
      );
    }

    return courses;
  }

  async getCourse(id: string): Promise<CourseWithDetails | undefined> {
    const course = this.courses.get(id);
    if (!course) return undefined;

    const instructor = this.instructors.get(course.instructorId);
    const category = this.categories.get(course.categoryId);
    
    if (!instructor || !category) return undefined;

    const sections = Array.from(this.courseSections.values())
      .filter(section => section.courseId === course.id)
      .sort((a, b) => a.orderIndex - b.orderIndex)
      .map(section => ({
        ...section,
        lessons: Array.from(this.lessons.values())
          .filter(lesson => lesson.sectionId === section.id)
          .sort((a, b) => a.orderIndex - b.orderIndex)
      }));

    return {
      ...course,
      instructor,
      category,
      sections
    };
  }

  async getFeaturedCourses(): Promise<Course[]> {
    return Array.from(this.courses.values()).filter(course => course.featured);
  }

  async createCourse(insertCourse: InsertCourse): Promise<Course> {
    const id = randomUUID();
    const course: Course = { 
      ...insertCourse, 
      id, 
      rating: 0, 
      reviewCount: 0, 
      studentCount: 0, 
      featured: false 
    };
    this.courses.set(id, course);
    return course;
  }

  async getUserEnrollments(userId: string): Promise<EnrollmentWithCourse[]> {
    const enrollments = Array.from(this.enrollments.values())
      .filter(enrollment => enrollment.userId === userId);

    return enrollments.map(enrollment => {
      const course = this.courses.get(enrollment.courseId);
      const instructor = course ? this.instructors.get(course.instructorId) : undefined;
      
      return {
        ...enrollment,
        course: {
          ...course!,
          instructor: instructor!
        }
      };
    }).filter(enrollment => enrollment.course);
  }

  async enrollUserInCourse(insertEnrollment: InsertEnrollment): Promise<Enrollment> {
    const id = randomUUID();
    const enrollment: Enrollment = { 
      ...insertEnrollment, 
      id, 
      progress: 0, 
      enrolledAt: new Date() 
    };
    this.enrollments.set(id, enrollment);
    return enrollment;
  }

  async updateEnrollmentProgress(enrollmentId: string, progress: number): Promise<void> {
    const enrollment = this.enrollments.get(enrollmentId);
    if (enrollment) {
      enrollment.progress = progress;
      this.enrollments.set(enrollmentId, enrollment);
    }
  }

  async getUserLessonProgress(userId: string, lessonId: string): Promise<UserProgress | undefined> {
    return Array.from(this.userProgress.values())
      .find(progress => progress.userId === userId && progress.lessonId === lessonId);
  }

  async updateUserLessonProgress(userId: string, lessonId: string, completed: boolean): Promise<void> {
    const existing = await this.getUserLessonProgress(userId, lessonId);
    
    if (existing) {
      existing.completed = completed;
      existing.completedAt = completed ? new Date() : null;
      this.userProgress.set(existing.id, existing);
    } else {
      const id = randomUUID();
      const progress: UserProgress = {
        id,
        userId,
        lessonId,
        completed,
        completedAt: completed ? new Date() : null
      };
      this.userProgress.set(id, progress);
    }
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = { 
      ...insertMessage, 
      id, 
      createdAt: new Date() 
    };
    this.contactMessages.set(id, message);
    return message;
  }
}

export const storage = new MemStorage();
