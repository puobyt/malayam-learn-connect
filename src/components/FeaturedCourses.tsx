import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  Users, 
  Star, 
  PlayCircle,
  Award
} from "lucide-react";

const featuredCourses = [
  {
    id: 1,
    title: "US Real Estate Investment Fundamentals",
    titleMalayalam: "അമേരിക്കൻ റിയൽ എസ്റ്റേറ്റ് നിക്ഷേപം",
    instructor: "Ravi Menon",
    instructorMalayalam: "രവി മേനോൻ",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=250&fit=crop",
    price: "$199",
    originalPrice: "$299",
    rating: 4.8,
    students: 2847,
    duration: "12 hours",
    level: "Beginner",
    category: "Real Estate",
    description: "Complete guide to investing in US real estate market for Malayalees abroad",
    highlights: ["Property analysis", "Financing options", "Legal requirements", "Tax implications"]
  },
  {
    id: 2,
    title: "Classical Bharatanatyam for Beginners",
    titleMalayalam: "ആരംഭകർക്കുള്ള ഭരതനാട്യം",
    instructor: "Dr. Lakshmi Nair",
    instructorMalayalam: "ഡോ. ലക്ഷ്മി നായർ",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop",
    price: "$149",
    originalPrice: "$199",
    rating: 4.9,
    students: 1234,
    duration: "20 hours",
    level: "Beginner",
    category: "Arts",
    description: "Learn the fundamentals of Bharatanatyam with traditional Kerala style",
    highlights: ["Basic positions", "Hand gestures", "Facial expressions", "Simple choreography"]
  },
  {
    id: 3,
    title: "Ayurvedic Cooking & Nutrition",
    titleMalayalam: "ആയുർവേദ പാചകവും പോഷകാഹാരവും",
    instructor: "Priya Krishnan",
    instructorMalayalam: "പ്രിയ കൃഷ്ണൻ",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=250&fit=crop",
    price: "$89",
    originalPrice: "$129",
    rating: 4.7,
    students: 3456,
    duration: "8 hours",
    level: "All Levels",
    category: "Wellness",
    description: "Traditional Ayurvedic recipes and nutritional principles for modern life",
    highlights: ["Dosha identification", "Seasonal cooking", "Herbal remedies", "Meal planning"]
  }
];

const FeaturedCourses = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Featured Courses
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Popular Courses This Month
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of Malayalees learning new skills and advancing their careers
          </p>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {featuredCourses.map((course) => (
            <Card key={course.id} className="group hover:shadow-glow transition-all duration-300 border-0 bg-card overflow-hidden">
              <div className="relative">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <Badge 
                  variant="secondary" 
                  className="absolute top-3 left-3 bg-primary text-primary-foreground"
                >
                  {course.category}
                </Badge>
                <Button 
                  size="sm" 
                  variant="secondary"
                  className="absolute top-3 right-3 bg-background/80 hover:bg-background"
                >
                  <PlayCircle className="h-4 w-4 mr-1" />
                  Preview
                </Button>
              </div>

              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Course Title */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                      {course.title}
                    </h3>
                    <p className="text-sm text-primary font-medium">
                      {course.titleMalayalam}
                    </p>
                  </div>

                  {/* Instructor */}
                  <div className="text-sm text-muted-foreground">
                    by {course.instructor} ({course.instructorMalayalam})
                  </div>

                  {/* Rating & Stats */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="font-medium">{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{course.students.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {course.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground">What you'll learn:</p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {course.highlights.slice(0, 3).map((highlight, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <Award className="h-3 w-3 text-primary flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Price and CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-foreground">{course.price}</span>
                      <span className="text-sm text-muted-foreground line-through">{course.originalPrice}</span>
                    </div>
                    <Button 
                      size="sm"
                      className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg transition-all"
                    >
                      Enroll Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            size="lg" 
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            Browse All Courses
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCourses;