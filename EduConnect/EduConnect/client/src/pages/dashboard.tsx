import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Calendar, Target, Trophy, Flame, Search, Tag, UserCog, Book, TrendingUp } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ProgressRing from "@/components/progress-ring";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { EnrollmentWithCourse } from "@shared/schema";

export default function Dashboard() {
  const { data: enrollments, isLoading } = useQuery<EnrollmentWithCourse[]>({
    queryKey: ["/api/user/enrollments"],
  });

  // Mock data for demo since we don't have user authentication
  const mockStats = {
    weeklyProgress: 70,
    weeklyHours: 12.5,
    lessonsCompleted: 8,
    streakDays: 5,
  };

  const mockWeeklyActivity = [
    { day: "Monday", hours: 2.4, progress: 80 },
    { day: "Tuesday", hours: 1.8, progress: 60 },
    { day: "Wednesday", hours: 3.0, progress: 100 },
    { day: "Thursday", hours: 1.2, progress: 40 },
    { day: "Friday", hours: 2.7, progress: 90 },
    { day: "Saturday", hours: 0.8, progress: 25 },
    { day: "Sunday", hours: 0.6, progress: 20 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Your Learning Journey</h1>
          <p className="text-muted-foreground text-lg">
            Track your progress and continue where you left off
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Progress Overview */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Courses */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Book className="h-5 w-5" />
                  Current Courses
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="space-y-4">
                    {[...Array(2)].map((_, i) => (
                      <div key={i} className="flex items-center space-x-4 p-4 bg-muted rounded-lg animate-pulse">
                        <div className="w-16 h-16 bg-muted-foreground/20 rounded-lg"></div>
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-muted-foreground/20 rounded w-3/4"></div>
                          <div className="h-3 bg-muted-foreground/20 rounded w-1/2"></div>
                          <div className="h-2 bg-muted-foreground/20 rounded"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : enrollments && enrollments.length > 0 ? (
                  <div className="space-y-4">
                    {enrollments.map((enrollment) => (
                      <div
                        key={enrollment.id}
                        className="flex items-center space-x-4 p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                        data-testid={`enrollment-${enrollment.course.id}`}
                      >
                        <img
                          src={enrollment.course.thumbnail || "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"}
                          alt={enrollment.course.title}
                          className="w-16 h-16 rounded-lg object-cover"
                        />

                        <div className="flex-1">
                          <h4 className="font-semibold text-foreground">{enrollment.course.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            by {enrollment.course.instructor?.name || "Unknown Instructor"}
                          </p>

                          {/* Progress Bar */}
                          <div className="mt-2">
                            <div className="flex justify-between text-sm mb-1">
                              <span className="text-muted-foreground">Progress</span>
                              <span className="text-foreground font-medium">{enrollment.progress}%</span>
                            </div>
                            <Progress value={enrollment.progress} className="h-2" />
                          </div>
                        </div>

                        <Link href={`/course/${enrollment.course.id}`}>
                          <Button data-testid={`button-continue-${enrollment.course.id}`}>
                            Continue
                          </Button>
                        </Link>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Book className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">You haven't enrolled in any courses yet.</p>
                    <Link href="/courses">
                      <Button data-testid="button-browse-courses">Browse Courses</Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Weekly Activity Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Weekly Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockWeeklyActivity.map((day) => (
                    <div key={day.day} className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground w-20">{day.day}</span>
                      <div className="flex items-center space-x-2 flex-1">
                        <Progress value={day.progress} className="h-2 flex-1 max-w-32" />
                        <span className="text-sm font-medium text-foreground w-12 text-right">
                          {day.hours}h
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-foreground mb-1" data-testid="total-weekly-hours">
                      {mockStats.weeklyHours} hours
                    </div>
                    <div className="text-sm text-muted-foreground">This week</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stats Sidebar */}
          <div className="space-y-6">
            {/* Weekly Progress */}
            <Card>
              <CardHeader>
                <CardTitle>This Week</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center mb-6">
                  <ProgressRing progress={mockStats.weeklyProgress} />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Hours Learned</span>
                    <span className="font-medium text-foreground" data-testid="weekly-hours">
                      {mockStats.weeklyHours}h
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Lessons Completed</span>
                    <span className="font-medium text-foreground" data-testid="lessons-completed">
                      {mockStats.lessonsCompleted}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Streak Days</span>
                    <span className="font-medium text-foreground" data-testid="streak-days">
                      {mockStats.streakDays}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-accent/10 rounded-lg">
                    <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                      <Trophy className="h-5 w-5 text-accent-foreground" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">First Course Complete!</div>
                      <div className="text-xs text-muted-foreground">Finished React Basics</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 bg-primary/10 rounded-lg">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <Flame className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground">5-Day Streak</div>
                      <div className="text-xs text-muted-foreground">Keep it up!</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Link href="/courses">
                    <Button variant="ghost" className="w-full justify-start" data-testid="button-browse-new-courses">
                      <Search className="h-4 w-4 mr-3 text-primary" />
                      Browse New Courses
                    </Button>
                  </Link>
                  <Button variant="ghost" className="w-full justify-start" data-testid="button-view-certificates">
                    <Tag className="h-4 w-4 mr-3 text-secondary" />
                    View Certificates
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" data-testid="button-update-profile">
                    <UserCog className="h-4 w-4 mr-3 text-accent" />
                    Update Profile
                  </Button>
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
