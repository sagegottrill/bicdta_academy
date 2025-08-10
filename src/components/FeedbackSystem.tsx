import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useAppContext } from '@/contexts/AppContext';
import { MessageSquare, Star, Send, User, GraduationCap } from 'lucide-react';

const FeedbackSystem: React.FC = () => {
  const { language, submitFeedback, feedback } = useAppContext();
  const [feedbackType, setFeedbackType] = useState<'student' | 'facilitator'>('student');
  const [rating, setRating] = useState<number>(5);
  const [content, setContent] = useState('');
  const [showForm, setShowForm] = useState(false);

  const translations = {
    en: {
      feedback: 'Feedback System',
      submit: 'Submit Feedback',
      student: 'Student Feedback',
      facilitator: 'Facilitator Feedback',
      rating: 'Rating',
      message: 'Your Message',
      placeholder: 'Share your thoughts about the curriculum, lessons, or suggestions for improvement...',
      recent: 'Recent Feedback',
      send: 'Send Feedback',
      cancel: 'Cancel',
      thankYou: 'Thank you for your feedback!',
      improvement: 'Continuous Improvement',
      community: 'Community Input'
    },
    ha: {
      feedback: 'Tsarin Ra\'ayi',
      submit: 'Tura Ra\'ayi',
      student: 'Ra\'ayin Dalibi',
      facilitator: 'Ra\'ayin Malami',
      rating: 'Kimanta',
      message: 'Sakonka',
      placeholder: 'Raba tunaninka game da manhaja, darussa, ko shawarwari don ingantawa...',
      recent: 'Ra\'ayoyi na baya-bayan nan',
      send: 'Aika Ra\'ayi',
      cancel: 'Soke',
      thankYou: 'Na gode da ra\'ayinka!',
      improvement: 'Ci gaba da ingantawa',
      community: 'Gudummawar Al\'umma'
    },
    kr: {
      feedback: 'Tsarin Ra\'ayi',
      submit: 'Aika Ra\'ayi',
      student: 'Ra\'ayin Dalibi',
      facilitator: 'Ra\'ayin Malami',
      rating: 'Kimanta',
      message: 'Sakonku',
      placeholder: 'Faɗi ra\'ayinka game da manhaja, darussa, ko shawarwari don ingantawa...',
      recent: 'Ra\'ayoyi na baya-bayan nan',
      send: 'Aika Ra\'ayi',
      cancel: 'Soke',
      thankYou: 'Na gode da ra\'ayinku!',
      improvement: 'Ci gaba da ingantawa',
      community: 'Gudummawar Al\'umma'
    }
  };

  const t = translations[language];

  const handleSubmit = () => {
    if (content.trim()) {
      submitFeedback({
        type: feedbackType,
        content: content.trim(),
        rating
      });
      setContent('');
      setRating(5);
      setShowForm(false);
    }
  };

  const renderStars = (rating: number, interactive: boolean = false) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-5 w-5 ${
              star <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
            } ${interactive ? 'cursor-pointer hover:text-yellow-400' : ''}`}
            onClick={interactive ? () => setRating(star) : undefined}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6 font-poppins bg-sand rounded-xl">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-terracotta">💬 {t.feedback}</h1>
        <Button onClick={() => setShowForm(true)} className="flex items-center gap-2 rounded-xl bg-mosque text-white font-bold font-poppins">
          <MessageSquare className="h-4 w-4" />
          {t.submit}
        </Button>
      </div>

      {/* Feedback Form */}
      {showForm && (
        <Card className="rounded-xl bg-sky text-mosque font-poppins">
          <CardHeader>
            <CardTitle className="text-lg">{t.submit}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-base font-medium mb-3 block text-mosque font-nunito">Feedback Type</Label>
              <RadioGroup
                value={feedbackType}
                onValueChange={(value: 'student' | 'facilitator') => setFeedbackType(value)}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="student" id="student" />
                  <Label htmlFor="student" className="flex items-center gap-2 font-nunito">
                    <User className="h-4 w-4" />
                    {t.student}
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="facilitator" id="facilitator" />
                  <Label htmlFor="facilitator" className="flex items-center gap-2 font-nunito">
                    <GraduationCap className="h-4 w-4" />
                    {t.facilitator}
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label className="text-base font-medium mb-3 block text-mosque font-nunito">{t.rating}</Label>
              {renderStars(rating, true)}
            </div>

            <div>
              <Label htmlFor="feedback-content" className="text-base font-medium mb-3 block text-mosque font-nunito">
                {t.message}
              </Label>
              <Textarea
                id="feedback-content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={t.placeholder}
                rows={4}
                className="rounded-xl bg-sand text-mosque font-nunito"
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSubmit} className="flex items-center gap-2 rounded-xl bg-mosque text-white font-bold font-poppins">
                <Send className="h-4 w-4" />
                {t.send}
              </Button>
              <Button variant="outline" onClick={() => setShowForm(false)} className="rounded-xl font-poppins">
                {t.cancel}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Community Improvement Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="rounded-xl bg-accentyellow text-mosque font-poppins">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">🌱 {t.improvement}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-mosque mb-4 font-nunito">
              Your feedback helps us improve the curriculum annually based on community needs and local realities.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-mosque rounded-full"></div>
                <span className="text-sm font-nunito">Content relevance to local context</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-sky rounded-full"></div>
                <span className="text-sm font-nunito">Multimedia effectiveness</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-terracotta rounded-full"></div>
                <span className="text-sm font-nunito">Assessment quality</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-xl bg-sky text-mosque font-poppins">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">🤝 {t.community}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-mosque mb-4 font-nunito">
              We value input from students, teachers, and the wider community to make learning better for everyone.
            </p>
            <div className="flex flex-wrap gap-2">
              {feedback.slice(-4).reverse().map((fb, idx) => (
                <Badge key={idx} variant="secondary" className="bg-mosque text-white rounded-xl font-nunito">
                  {fb.content}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Feedback */}
      <Card className="rounded-xl bg-sky text-mosque font-poppins">
        <CardHeader>
          <CardTitle className="text-lg">{t.recent}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {feedback.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No feedback yet. Be the first to share your thoughts!</p>
            ) : (
              feedback.slice(-5).reverse().map((item) => (
                <div key={item.id} className="border-l-4 border-blue-500 pl-4 py-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant={item.type === 'student' ? 'default' : 'secondary'}>
                      {item.type === 'student' ? t.student : t.facilitator}
                    </Badge>
                    {renderStars(item.rating)}
                    <span className="text-xs text-gray-500">
                      {new Date(item.date).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{item.content}</p>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FeedbackSystem;