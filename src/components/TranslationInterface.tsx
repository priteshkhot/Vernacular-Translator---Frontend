import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Languages, BookOpen } from "lucide-react";

interface TranslationResult {
  original_text: string;
  translated_text: string;
  grade_level: number;
  confidence_score: number;
  technical_terms_used: string[];
  cultural_adaptations: string[];
  processing_time: number;
}

const TranslationInterface = () => {
  const [text, setText] = useState("");
  const [grade, setGrade] = useState("");
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleTranslate = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:5000/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          text, 
          grade_level: grade ? parseInt(grade) : undefined 
        })
      });
      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error("Error:", error);
    }
    setLoading(false);
  };

  const getConfidenceColor = (score: number) => {
    if (score >= 0.8) return "text-success";
    if (score >= 0.6) return "text-warning";
    return "text-destructive";
  };

  return (
    <div className="space-y-8">
      {/* Input Section */}
      <Card className="shadow-elegant">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <Languages className="w-6 h-6" />
            Translation Input
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="text-input" className="text-base font-medium">
              Enter text to translate
            </Label>
            <Textarea
              id="text-input"
              placeholder="Paste your STEM content here for adaptive translation..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="mt-2 min-h-[120px] resize-none"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="grade-input" className="text-base font-medium">
                Target Grade Level
              </Label>
              <Input
                id="grade-input"
                type="number"
                placeholder="9 (default)"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="mt-2"
                min="1"
                max="12"
              />
            </div>
            <div className="flex items-end">
              <Button
                variant="translate"
                size="lg"
                onClick={handleTranslate}
                disabled={loading || !text.trim()}
                className="w-full"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Translating...
                  </>
                ) : (
                  <>
                    <Languages className="w-5 h-5" />
                    Translate
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Section */}
      {result && (
        <Card className="shadow-elegant">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <BookOpen className="w-6 h-6" />
              Translation Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Main Translation */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">
                  Original Text
                </Label>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm leading-relaxed">{result.original_text}</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">
                  Translated Text
                </Label>
                <div className="p-4 bg-gradient-subtle rounded-lg border border-accent/20">
                  <p className="text-sm leading-relaxed">{result.translated_text}</p>
                </div>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-card border border-border rounded-lg">
                <Label className="text-xs font-medium text-muted-foreground">Grade Level</Label>
                <p className="text-2xl font-bold text-primary">{result.grade_level}</p>
              </div>
              <div className="p-4 bg-card border border-border rounded-lg">
                <Label className="text-xs font-medium text-muted-foreground">Confidence</Label>
                <p className={`text-2xl font-bold ${getConfidenceColor(result.confidence_score)}`}>
                  {(result.confidence_score * 100).toFixed(1)}%
                </p>
              </div>
              <div className="p-4 bg-card border border-border rounded-lg">
                <Label className="text-xs font-medium text-muted-foreground">Technical Terms</Label>
                <p className="text-2xl font-bold text-secondary">
                  {result.technical_terms_used.length}
                </p>
              </div>
              <div className="p-4 bg-card border border-border rounded-lg">
                <Label className="text-xs font-medium text-muted-foreground">Processing Time</Label>
                <p className="text-2xl font-bold text-accent">{result.processing_time}s</p>
              </div>
            </div>

            {/* Details */}
            {result.technical_terms_used.length > 0 && (
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">
                  Technical Terms Used
                </Label>
                <div className="flex flex-wrap gap-2">
                  {result.technical_terms_used.map((term, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-secondary/20 text-secondary border border-secondary/30 rounded-full text-xs font-medium"
                    >
                      {term}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {result.cultural_adaptations.length > 0 && (
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-muted-foreground">
                  Cultural Adaptations
                </Label>
                <div className="space-y-2">
                  {result.cultural_adaptations.map((adaptation, index) => (
                    <div
                      key={index}
                      className="p-3 bg-accent/10 border border-accent/20 rounded-lg"
                    >
                      <p className="text-sm text-accent-foreground">{adaptation}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TranslationInterface;