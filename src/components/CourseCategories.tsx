import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  Book, 
  Music, 
  Leaf, 
  Briefcase, 
  Heart,
  ArrowRight,
  Users
} from "lucide-react";

const categories = [
  {
    id: 1,
    title: "Real Estate in US",
    titleMalayalam: "അമേരിക്കയിലെ റിയൽ എസ്റ്റേറ്റ്",
    description: "Learn property investment, buying, selling, and real estate laws in America",
    icon: Home,
    courseCount: 25,
    color: "from-blue-500 to-blue-600"
  },
  {
    id: 2,
    title: "Bible Studies",
    titleMalayalam: "ബൈബിൾ പഠനം",
    description: "Deep theological studies and biblical interpretations in Malayalam",
    icon: Book,
    courseCount: 40,
    color: "from-purple-500 to-purple-600"
  },
  {
    id: 3,
    title: "Bharatanatyam & Arts",
    titleMalayalam: "ഭരതനാട്യവും കലകളും",
    description: "Classical dance, music, and traditional Kerala performing arts",
    icon: Music,
    courseCount: 30,
    color: "from-pink-500 to-rose-600"
  },
  {
    id: 4,
    title: "Ayurveda & Wellness",
    titleMalayalam: "ആയുർവേദവും ആരോഗ്യവും",
    description: "Traditional medicine, herbal remedies, and holistic health practices",
    icon: Leaf,
    courseCount: 20,
    color: "from-green-500 to-emerald-600"
  },
  {
    id: 5,
    title: "Business & Entrepreneurship",
    titleMalayalam: "ബിസിനസ്സും സംരംഭകത്വവും",
    description: "Start and grow your business with practical strategies",
    icon: Briefcase,
    courseCount: 35,
    color: "from-orange-500 to-orange-600"
  },
  {
    id: 6,
    title: "Community & Culture",
    titleMalayalam: "സമൂഹവും സംസ്കാരവും",
    description: "Preserve Malayalam heritage and build stronger communities",
    icon: Heart,
    courseCount: 15,
    color: "from-red-500 to-red-600"
  }
];

const CourseCategories = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Course Categories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our diverse range of courses designed specifically for the Malayalee community
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Card key={category.id} className="group hover:shadow-glow transition-all duration-300 border-0 bg-card/80 backdrop-blur">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} p-3 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>

                    {/* Content */}
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {category.title}
                      </h3>
                      <p className="text-sm text-primary font-medium">
                        {category.titleMalayalam}
                      </p>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {category.description}
                      </p>
                    </div>

                    {/* Stats and CTA */}
                    <div className="flex items-center justify-between pt-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>{category.courseCount} courses</span>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-primary hover:text-primary-foreground hover:bg-primary group-hover:translate-x-1 transition-all"
                      >
                        Explore
                        <ArrowRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button 
            size="lg" 
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            View All Categories
            <ArrowRight className="h-5 w-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CourseCategories;