"use client";

import { useState } from "react";
import { useResumeStore } from "@/store/useResumeStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";

export function AdditionalForm() {
  const { achievements, hobbies, updateAchievements, updateHobbies } =
    useResumeStore();
  const [newAchievement, setNewAchievement] = useState("");
  const [newHobby, setNewHobby] = useState("");

  const handleAddAchievement = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAchievement.trim()) {
      updateAchievements([...achievements, newAchievement.trim()]);
      setNewAchievement("");
    }
  };

  const handleRemoveAchievement = (index: number) => {
    updateAchievements(achievements.filter((_, i) => i !== index));
  };

  const handleAddHobby = (e: React.FormEvent) => {
    e.preventDefault();
    if (newHobby.trim()) {
      updateHobbies([...hobbies, newHobby.trim()]);
      setNewHobby("");
    }
  };

  const handleRemoveHobby = (index: number) => {
    updateHobbies(hobbies.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-medium mb-4">Achievements</h3>
        <div className="space-y-4">
          <form onSubmit={handleAddAchievement} className="flex gap-2">
            <div className="flex-1">
              <Label htmlFor="achievement" className="sr-only">
                Achievement
              </Label>
              <Input
                id="achievement"
                placeholder="Add an achievement..."
                value={newAchievement}
                onChange={(e) => setNewAchievement(e.target.value)}
              />
            </div>
            <Button type="submit">Add</Button>
          </form>
          <div className="space-y-2">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-2 border rounded-lg"
              >
                <span>{achievement}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveAchievement(index)}
                >
                  <X className="size-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium mb-4">Hobbies & Interests</h3>
        <div className="space-y-4">
          <form onSubmit={handleAddHobby} className="flex gap-2">
            <div className="flex-1">
              <Label htmlFor="hobby" className="sr-only">
                Hobby
              </Label>
              <Input
                id="hobby"
                placeholder="Add a hobby or interest..."
                value={newHobby}
                onChange={(e) => setNewHobby(e.target.value)}
              />
            </div>
            <Button type="submit">Add</Button>
          </form>
          <div className="flex flex-wrap gap-2">
            {hobbies.map((hobby, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-muted px-3 py-1 rounded-full"
              >
                <span>{hobby}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="size-4 p-0"
                  onClick={() => handleRemoveHobby(index)}
                >
                  <X className="size-3" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
