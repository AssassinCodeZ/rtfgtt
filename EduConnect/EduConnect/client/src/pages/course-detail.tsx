import { useParams } from "wouter";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Star, Clock, Users, PlayCircle, Lock, CheckCircle, Video, FileText, Code, Tag, Infinity, ChevronDown } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { CourseWithDetails } from "@shared/schema";

export default function CourseDetail() {
  const { id } = useParams<{ id: string }>();
  const [openSections, setOpenSections] = useState<string[]>([]);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: course, isLoading } = useQuery<CourseWithDetails>({
    queryKey: ["/api/courses", id],
    enabled: !!id,
  });

  const enrollMutation = useMutation({
    mutationFn: async (courseId: string) => {
      return apiRequest("POST", "/api/enrollments", { courseId });
    },
    onSuccess: () => {
      toast({
        title: "Enrolled Successfully!",
        description: "You've been enrolled in the course. Start learning now!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/user/enrollments"] });
    },
    onError: () => {
      toast({
        title: "Enrollment Failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      });
    },
  });

  const toggleSection = (sectionId: string) => {
    setOpenSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const handleEnroll = () => {
    if (course) {
      enrollMutation.mutate(course.id);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-1/3 mb-4"></div>
            <div className="h-12 bg-muted rounded w-2/3 mb-6"></div>
            <div className="h-4 bg-muted rounded mb-2"></div>
            <div className="h-4 bg-muted rounded w-4/5"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Course Not Found</h1>
            <p className="text-muted-foreground">The course you're looking for doesn't exist.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Course Header */}
            <div className="mb-8">
              <div className="flex items-center space-x-2 mb-4">
                <Badge variant="secondary">{course.category.name}</Badge>
                <Badge variant="outline">{course.level}</Badge>
              </div>

              <h1 className="text-4xl font-bold text-foreground mb-4" data-testid="course-title">
                {course.title}
              </h1>

              <p className="text-lg text-muted-foreground mb-6" data-testid="course-description">
                {course.description}
              </p>

              {/* Course Stats */}
              <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-accent mr-2 fill-current" />
                  <span className="font-medium text-foreground">{course.rating}</span>
                  <span className="ml-1">({course.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-2" />
                  <span>{course.studentCount} students</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>{course.duration} total</span>
                </div>
                <div className="flex items-center">
                  <PlayCircle className="h-4 w-4 mr-2" />
                  <span>{course.lessonCount} lessons</span>
                </div>
              </div>
            </div>

            {/* Course Curriculum */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-6">Course Curriculum</h3>

                <div className="space-y-4">
                  {course.sections.map((section, index) => (
                    <Collapsible
                      key={section.id}
                      open={openSections.includes(section.id)}
                      onOpenChange={() => toggleSection(section.id)}
                    >
                      <CollapsibleTrigger asChild>
                        <Button
                          variant="ghost"
                          className="w-full p-4 text-left bg-muted hover:bg-muted/80 transition-colors flex items-center justify-between"
                          data-testid={`section-toggle-${index}`}
                        >
                          <div className="flex items-center space-x-3">
                            <PlayCircle className="h-5 w-5 text-primary" />
                            <span className="font-medium text-foreground">{section.title}</span>
                          </div>
                          <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                            <span>{section.lessonCount} lessons</span>
                            <span>{section.duration}</span>
                            <ChevronDown className={`h-4 w-4 transition-transform ${openSections.includes(section.id) ? 'rotate-180' : ''}`} />
                          </div>
                        </Button>
                      </CollapsibleTrigger>

                      <CollapsibleContent className="bg-card">
                        {section.lessons.map((lesson, lessonIndex) => (
                          <div
                            key={lesson.id}
                            className="p-4 border-t border-border flex items-center justify-between hover:bg-muted/30 transition-colors"
                            data-testid={`lesson-${index}-${lessonIndex}`}
                          >
                            <div className="flex items-center space-x-3">
                              <PlayCircle className="h-4 w-4 text-muted-foreground" />
                              <span className="text-foreground">{lesson.title}</span>
                            </div>
                            <div className="flex items-center space-x-3 text-sm text-muted-foreground">
                              <span>{lesson.duration}</span>
                              {index === 0 && lessonIndex < 2 ? (
                                <CheckCircle className="h-4 w-4 text-secondary" />
                              ) : (
                                <Lock className="h-4 w-4" />
                              )}
                            </div>
                          </div>
                        ))}
                      </CollapsibleContent>
                    </Collapsible>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Enrollment Card */}
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <img
                  src={course.thumbnail}
                  alt="Course preview"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />

                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-foreground mb-2" data-testid="course-price">
                    ${course.price}
                  </div>
                  {course.originalPrice && (
                    <>
                      <div className="text-lg text-muted-foreground line-through">
                        ${course.originalPrice}
                      </div>
                      <div className="text-sm text-destructive font-medium">
                        {Math.round((1 - course.price / course.originalPrice) * 100)}% off - Limited time!
                      </div>
                    </>
                  )}
                </div>

                <Button 
                  className="w-full mb-4" 
                  size="lg"
                  onClick={handleEnroll}
                  disabled={enrollMutation.isPending}
                  data-testid="button-enroll-course"
                >
                  {enrollMutation.isPending ? "Enrolling..." : "Enroll Now"}
                </Button>

                <div className="text-center text-sm text-muted-foreground mb-4">
                  30-day money-back guarantee
                </div>

                {/* Course Includes */}
                <div className="space-y-3 pt-4 border-t border-border">
                  <h4 className="font-semibold text-foreground">This course includes:</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <Video className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">{course.duration} on-demand video</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FileText className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">15 downloadable resources</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Code className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">Hands-on coding exercises</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Tag className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">Tag of completion</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Infinity className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">Full lifetime access</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Instructor Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Your Instructor</h3>

                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={course.instructor.avatar}
                    alt={course.instructor.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-foreground" data-testid="instructor-name">
                      {course.instructor.name}
                    </div>
                    <div className="text-sm text-muted-foreground">{course.instructor.title}</div>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4">{course.instructor.bio}</p>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center">
                    <div className="font-semibold text-foreground">{course.instructor.rating}</div>
                    <div className="text-muted-foreground">Instructor Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-foreground">
                      {course.instructor.studentCount.toLocaleString()}
                    </div>
                    <div className="text-muted-foreground">Students</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
