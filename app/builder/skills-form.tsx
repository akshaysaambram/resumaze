"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { skillSchema, useResumeStore } from "@/store/useResumeStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

type Skill = z.infer<typeof skillSchema>;

export function SkillsForm() {
  const { skills, addSkill, removeSkill } = useResumeStore();

  const form = useForm<Skill>({
    resolver: zodResolver(skillSchema),
    defaultValues: {
      name: "",
      level: 3,
    },
  });

  function onSubmit(data: Skill) {
    addSkill(data);
    form.reset();
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="p-4 border rounded-lg flex justify-between items-center"
          >
            <div>
              <p className="font-medium">{skill.name}</p>
              {skill.level && (
                <div className="w-24 h-1 bg-muted mt-2">
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${(skill.level / 5) * 100}%` }}
                  />
                </div>
              )}
            </div>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => removeSkill(index)}
            >
              Remove
            </Button>
          </div>
        ))}
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Skill Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., JavaScript, Project Management"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="level"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Proficiency Level</FormLabel>
                <FormControl>
                  <Slider
                    min={1}
                    max={5}
                    step={1}
                    value={[field.value || 3]}
                    onValueChange={(value) => field.onChange(value[0])}
                    className="w-full"
                  />
                </FormControl>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Beginner</span>
                  <span>Expert</span>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit">Add Skill</Button>
        </form>
      </Form>
    </div>
  );
}
