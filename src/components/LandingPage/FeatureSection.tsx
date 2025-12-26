import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, ShoppingBag, Search, Sparkles, MapPin, Shield } from "lucide-react";

const FeatureSection = () => {
  const buyerFeatures = [
    {
      icon: Search,
      title: "Search Like Google",
      description:
        "Type 'swimming pool near me' or 'iPhone under ₹50,000' and get instant results with ratings.",
    },
    {
      icon: MessageCircle,
      title: "Direct Contact",
      description:
        "WhatsApp sellers directly. No middleman, no waiting - just instant communication.",
    },
    {
      icon: MapPin,
      title: "Local First",
      description: "Find trusted sellers in your city. See ratings, reviews, and verified profiles.",
    },
  ];

  const sellerFeatures = [
    {
      icon: ShoppingBag,
      title: "List in 2 Minutes",
      description:
        "Add photos, set price, write description. Your listing goes live instantly to thousands of buyers.",
    },
    {
      icon: Sparkles,
      title: "Get Found Easily",
      description:
        "Smart search shows your items to the right buyers. No complex SEO or marketing needed.",
    },
    {
      icon: Shield,
      title: "Build Trust",
      description:
        "Verified profile, customer reviews, and ratings help buyers choose you over competitors.",
    },
  ];

  return (
    <section className="max-w-full overflow-x-hidden px-2 py-12 sm:px-8 sm:py-20 lg:px-12">
      <div className="mx-auto w-full max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 px-1 text-center sm:mb-16">
          <h2 className="mb-4 text-2xl font-bold break-words sm:mb-6 sm:text-4xl lg:text-5xl">
            <span className="gradient-text">Why Choose Shoogle?</span>
          </h2>
          <p className="mx-auto max-w-full text-base text-muted-foreground sm:max-w-2xl sm:text-lg">
            Simple search for buyers. Easy listing for sellers. Trusted connections for everyone.
          </p>
        </div>
        <div className="grid max-w-full grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Seller Features */}
          <div className="space-y-6 sm:space-y-8">
            <div className="px-1 text-center sm:text-left">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary sm:mb-4">
                <ShoppingBag className="h-4 w-4" />
                For Sellers
              </div>
              <h3 className="mb-2 text-xl font-bold sm:mb-4 sm:text-2xl">Start Selling Today</h3>
              <p className="text-sm text-muted-foreground sm:text-base">
                Turn your items into income with our friendly seller tools.
              </p>
            </div>
            <div className="space-y-4 sm:space-y-6">
              {sellerFeatures.map((feature, index) => (
                <Card
                  key={index}
                  className="border-2 bg-card/50 backdrop-blur-xs transition-colors hover:border-primary/20"
                >
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="shrink-0 rounded-lg bg-primary/10 p-2 sm:p-3">
                        <feature.icon className="h-5 w-5 text-primary sm:h-6 sm:w-6" />
                      </div>
                      <div>
                        <h4 className="mb-1 text-base font-semibold sm:mb-2 sm:text-lg">
                          {feature.title}
                        </h4>
                        <p className="text-xs text-muted-foreground sm:text-base">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          {/* Buyer Features */}
          <div className="space-y-6 sm:space-y-8">
            <div className="px-1 text-center sm:text-left">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1.5 text-sm font-medium text-accent sm:mb-4">
                <Search className="h-4 w-4" />
                For Buyers
              </div>
              <h3 className="mb-2 text-xl font-bold sm:mb-4 sm:text-2xl">Discover Anything</h3>
              <p className="text-sm text-muted-foreground sm:text-base">
                Find exactly what you need through intelligent conversation.
              </p>
            </div>
            <div className="space-y-4 sm:space-y-6">
              {buyerFeatures.map((feature, index) => (
                <Card
                  key={index}
                  className="border-2 bg-card/50 backdrop-blur-xs transition-colors hover:border-accent/20"
                >
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="shrink-0 rounded-lg bg-accent/10 p-2 sm:p-3">
                        <feature.icon className="h-5 w-5 text-accent sm:h-6 sm:w-6" />
                      </div>
                      <div>
                        <h4 className="mb-1 text-base font-semibold sm:mb-2 sm:text-lg">
                          {feature.title}
                        </h4>
                        <p className="text-xs text-muted-foreground sm:text-base">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
