import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Ruler, Info } from "lucide-react";

interface MeasurementData {
  height: string;
  weight: string;
  shoulderWidth: string;
  chestCircumference: string;
  waistCircumference: string;
  hipCircumference: string;
  specialRequirements: string;
}

interface MeasurementFormProps {
  onMeasurementsChange: (measurements: string) => void;
  initialMeasurements?: string;
}

export default function MeasurementForm({ onMeasurementsChange, initialMeasurements }: MeasurementFormProps) {
  const [measurements, setMeasurements] = useState<MeasurementData>(() => {
    if (initialMeasurements) {
      try {
        return JSON.parse(initialMeasurements);
      } catch {
        return {
          height: "",
          weight: "",
          shoulderWidth: "",
          chestCircumference: "",
          waistCircumference: "",
          hipCircumference: "",
          specialRequirements: "",
        };
      }
    }
    return {
      height: "",
      weight: "",
      shoulderWidth: "",
      chestCircumference: "",
      waistCircumference: "",
      hipCircumference: "",
      specialRequirements: "",
    };
  });

  const handleInputChange = (field: keyof MeasurementData, value: string) => {
    const newMeasurements = { ...measurements, [field]: value };
    setMeasurements(newMeasurements);
    onMeasurementsChange(JSON.stringify(newMeasurements));
  };

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle className="flex items-center text-xl">
          <Ruler className="h-5 w-5 mr-2" />
          Custom Measurements (Optional)
        </CardTitle>
        <div className="flex items-start p-3 bg-primary/5 rounded-lg border border-primary/20">
          <Info className="h-4 w-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-slate-600">
            Providing measurements helps us ensure the perfect fit. All measurements are optional but recommended for custom sizing.
          </p>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="height">Height</Label>
            <Input
              id="height"
              placeholder="e.g., 5'10&quot; or 178 cm"
              value={measurements.height}
              onChange={(e) => handleInputChange("height", e.target.value)}
            />
          </div>
          
          <div>
            <Label htmlFor="weight">Weight</Label>
            <Input
              id="weight"
              placeholder="e.g., 180 lbs or 82 kg"
              value={measurements.weight}
              onChange={(e) => handleInputChange("weight", e.target.value)}
            />
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <h4 className="font-semibold text-slate-800">Body Measurements</h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="shoulderWidth">Shoulder Width</Label>
              <Input
                id="shoulderWidth"
                placeholder="e.g., 18 inches"
                value={measurements.shoulderWidth}
                onChange={(e) => handleInputChange("shoulderWidth", e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="chestCircumference">Chest Circumference</Label>
              <Input
                id="chestCircumference"
                placeholder="e.g., 42 inches"
                value={measurements.chestCircumference}
                onChange={(e) => handleInputChange("chestCircumference", e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="waistCircumference">Waist Circumference</Label>
              <Input
                id="waistCircumference"
                placeholder="e.g., 36 inches"
                value={measurements.waistCircumference}
                onChange={(e) => handleInputChange("waistCircumference", e.target.value)}
              />
            </div>
            
            <div>
              <Label htmlFor="hipCircumference">Hip Circumference</Label>
              <Input
                id="hipCircumference"
                placeholder="e.g., 40 inches"
                value={measurements.hipCircumference}
                onChange={(e) => handleInputChange("hipCircumference", e.target.value)}
              />
            </div>
          </div>
        </div>

        <Separator />

        <div>
          <Label htmlFor="specialRequirements">Special Requirements or Notes</Label>
          <Textarea
            id="specialRequirements"
            rows={3}
            placeholder="Any special sizing considerations, medical devices, or other requirements..."
            value={measurements.specialRequirements}
            onChange={(e) => handleInputChange("specialRequirements", e.target.value)}
          />
        </div>

        <div className="bg-slate-50 p-4 rounded-lg">
          <h5 className="font-semibold text-slate-800 mb-2">Measurement Guidelines</h5>
          <ul className="text-sm text-slate-600 space-y-1">
            <li>• Measurements should be taken with the person lying flat</li>
            <li>• Use a soft measuring tape for body circumferences</li>
            <li>• When in doubt, slightly larger measurements are preferred</li>
            <li>• Our team will review all measurements before final sizing</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}