import { Link } from "wouter";
import { Star, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Course } from "@shared/schema";

interface CourseCardProps {
  course: Course & {
    instructor?: { name: string };
    category?: { name: string };
  };
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="bg-card rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-border group">
      <div className="relative">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      <div className="p-6">
        {/* Course Meta */}
        <div className="flex items-center justify-between mb-3">
          {course.category && (
            <Badge variant="secondary" className="text-sm">
              {course.category.name}
            </Badge>
          )}
          <div className="flex items-center text-muted-foreground text-sm">
            <Star className="h-4 w-4 text-accent mr-1 fill-current" />
            <span data-testid={`rating-${course.id}`}>{course.rating}</span>
            <span className="ml-1">({course.reviewCount})</span>
          </div>
        </div>

        {/* Course Title & Description */}
        <h3 className="text-xl font-semibold text-foreground mb-2 line-clamp-2" data-testid={`title-${course.id}`}>
          {course.title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2" data-testid={`description-${course.id}`}>
          {course.description}
        </p>

        {/* Course Info */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {course.duration}
            </span>
            <span className="flex items-center">
              <Users className="h-4 w-4 mr-1" />
              {course.studentCount}
            </span>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-foreground" data-testid={`price-${course.id}`}>
              ${course.price}
            </div>
            {course.originalPrice && (
              <div className="text-sm text-muted-foreground line-through">
                ${course.originalPrice}
              </div>
            )}
          </div>
        </div>

        {/* Instructor */}
        {course.instructor && (
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 bg-muted rounded-full mr-3 flex items-center justify-center">
              <span className="text-xs font-medium">
                {course.instructor.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div>
              <div className="text-sm font-medium text-foreground">{course.instructor.name}</div>
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="flex gap-2">
          <Link href={`/course/${course.id}`} className="flex-1">
            <Button variant="outline" className="w-full" data-testid={`button-view-${course.id}`}>
              View Details
            </Button>
          </Link>
          <Button className="flex-1" data-testid={`button-enroll-${course.id}`}>
            Enroll Now
          </Button>
        </div>
      </div>
    </div>
  );
}
