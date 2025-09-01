import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowRight, Code, TrendingUp, Palette, Megaphone, Database, Camera } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import CourseCard from "@/components/course-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Course, Category } from "@shared/schema";

export default function Home() {
  const { data: featuredCourses, isLoading: coursesLoading } = useQuery<Course[]>({
    queryKey: ["/api/courses/featured"],
  });

  const { data: categories, isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const categoryIcons = {
    Programming: Code,
    Business: TrendingUp,
    Design: Palette,
    Marketing: Megaphone,
    "Data Science": Database,
    Photography: Camera,
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Master New Skills with{" "}
                <span className="text-accent">Expert-Led</span> Courses
              </h1>
              <p className="text-xl text-primary-foreground/90 leading-relaxed">
                Join thousands of learners advancing their careers through our comprehensive
                online courses. Learn at your own pace with world-class instructors.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/courses">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" data-testid="button-explore-courses">
                    Explore Courses
                  </Button>
                </Link>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                  data-testid="button-watch-demo"
                >
                  Watch Demo
                </Button>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-8 pt-8 border-t border-primary-foreground/20">
                <div className="text-center">
                  <div className="text-2xl font-bold" data-testid="stat-students">50,000+</div>
                  <div className="text-primary-foreground/80">Students</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold" data-testid="stat-courses">200+</div>
                  <div className="text-primary-foreground/80">Courses</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold" data-testid="stat-instructors">50+</div>
                  <div className="text-primary-foreground/80">Instructors</div>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                alt="Students collaborating in modern learning environment"
                className="rounded-2xl shadow-2xl w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Categories */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Explore Course Categories</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover courses across various disciplines designed to help you achieve your learning goals.
            </p>
          </div>

          {categoriesLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-muted rounded-xl p-6 animate-pulse">
                  <div className="w-12 h-12 bg-muted-foreground/20 rounded-lg mx-auto mb-4"></div>
                  <div className="h-4 bg-muted-foreground/20 rounded mb-2"></div>
                  <div className="h-3 bg-muted-foreground/20 rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {categories?.map((category) => {
                const IconComponent = categoryIcons[category.name as keyof typeof categoryIcons] || Code;
                return (
                  <Link
                    key={category.id}
                    href={`/courses?category=${category.name.toLowerCase()}`}
                    className="group cursor-pointer"
                    data-testid={`category-${category.name.toLowerCase()}`}
                  >
                    <div className="bg-muted hover:bg-primary/10 rounded-xl p-6 text-center transition-all duration-300 hover:shadow-lg border border-border hover:border-primary/30">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground mb-2">{category.name}</h3>
                      <p className="text-sm text-muted-foreground">{category.courseCount} courses</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Featured Courses</h2>
              <p className="text-muted-foreground">Hand-picked courses from our top instructors</p>
            </div>
            <Link href="/courses">
              <Button variant="outline" className="hidden sm:flex items-center gap-2" data-testid="button-view-all-courses">
                View All Courses
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          {coursesLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-card rounded-xl shadow-lg border border-border animate-pulse">
                  <div className="w-full h-48 bg-muted"></div>
                  <div className="p-6 space-y-4">
                    <div className="h-4 bg-muted rounded w-1/3"></div>
                    <div className="h-6 bg-muted rounded"></div>
                    <div className="h-4 bg-muted rounded"></div>
                    <div className="h-4 bg-muted rounded w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCourses?.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
