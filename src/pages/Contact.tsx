import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, User, Users } from "lucide-react";

const Contact = () => {
  const leaders = [
    {
      name: " মোঃ সোহেল রানা",
      position: "প্রতিষ্ঠাতা ও  পরিচালক",
      phone: "01780703075",
      description: "সার্বিক তত্ত্বাবধান ও নীতি নির্ধারণ"
    },
    {
      name: "অফিস নাম্বার",
      position: " যেকোনো প্রয়োজনে ফোন করুন",
      phone: "01722528164",
      description: ""
    },
  ];

  const makeCall = (number: string) => {
    window.location.href = `tel:${number}`;
  };

  const sendEmail = () => {
    window.location.href = "mailto:ridoan.zisan@gmail.com?subject=BOBDO App সম্পর্কে যোগাযোগ&body=আসসালামু আলাইকুম,%0A%0Aআমি BOBDO অ্যাপ সম্পর্কে জানতে চাই...";
  };

  return (
    <Layout title="যোগাযোগ">
      <div className="px-4 space-y-6">
        {/* Header Message */}
        <Card className="border-primary/20 bg-gradient-to-br from-blue-50 to-blue-100">
          <CardContent className="p-6 text-center">
            <Phone className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold font-bengali mb-2">
              যোগাযোগ করুন
            </h3>
            <p className="text-muted-foreground font-bengali text-sm">
              যেকোনো সাহায্যের জন্য আমরা ২৪/৭ উপলব্ধ
            </p>
          </CardContent>
        </Card>

        {/* Leadership Team */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold font-bengali text-center">
            পরিচালনা পরিষদ
          </h2>
          
          {leaders.map((leader, index) => (
            <Card key={index} className="border-l-4 border-l-primary">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <User className="h-4 w-4 text-primary" />
                      <h3 className="font-bold font-bengali text-lg">
                        {leader.name}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground font-bengali mb-1">
                      {leader.position}
                    </p>
                    <p className="text-xs text-muted-foreground font-bengali">
                      {leader.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-success" />
                    <span className="font-mono text-lg font-semibold text-success">
                      {leader.phone}
                    </span>
                  </div>
                  <Button
                    onClick={() => makeCall(leader.phone)}
                    className="btn-ripple bg-success hover:bg-success/90 text-success-foreground"
                    size="sm"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    কল করুন
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Emergency Contact */}
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-bengali text-red-800">
              <Phone className="h-5 w-5" />
              জরুরি হটলাইন
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600 mb-2">
                ০১৭২২৫২৮১৬৪
              </div>
              <p className="text-red-700 font-bengali text-sm mb-4">
                ২৪ ঘন্টা জরুরি রক্তের জন্য কল করুন
              </p>
              <Button
                onClick={() => makeCall("01722528164")}
                className="w-full bg-red-600 hover:bg-red-700 text-white btn-ripple"
              >
                <Phone className="h-5 w-5 mr-2" />
                এখনই কল করুন
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Developer Contact */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-bengali">
              <Mail className="h-5 w-5 text-primary" />
              ডেভেলপার যোগাযোগ
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="font-bengali mb-4 text-muted-foreground">
              অ্যাপ সংক্রান্ত কোনো সমস্যা বা পরামর্শের জন্য
            </p>
            <Button
              onClick={sendEmail}
              variant="outline"
              className="w-full border-blue-500 text-blue-600 hover:bg-blue-50"
            >
              <Mail className="h-5 w-5 mr-2" />
              ইমেইল পাঠান
            </Button>
          </CardContent>
        </Card>

        {/* Social Media & Organization Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-bengali">
              <Users className="h-5 w-5 text-primary" />
              সংগঠনের তথ্য
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-bengali text-sm">প্রতিষ্ঠিত:</span>
              <span className="font-semibold">২০১৬ সাল</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-bengali text-sm">সদস্য সংখ্যা:</span>
              <span className="font-semibold">৬৮০০০+</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-bengali text-sm">কার্যক্ষেত্র:</span>
              <span className="font-semibold font-bengali">বগুড়া জেলা</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-bengali text-sm">সেবার ধরন:</span>
              <span className="font-semibold font-bengali">সম্পূর্ণ বিনামূল্যে</span>
            </div>
          </CardContent>
        </Card>

        {/* Office Hours */}
        <Card>
          <CardHeader>
            <CardTitle className="font-bengali">অফিস সময়</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="font-bengali">সাধারণ যোগাযোগ:</span>
              <span className="font-bengali">সকাল ৯টা - রাত ৯টা</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bengali text-red-600 font-semibold">জরুরি সেবা:</span>
              <span className="font-bengali text-red-600 font-semibold">২৪/৭ উপলব্ধ</span>
            </div>
          </CardContent>
        </Card>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-green-800 font-bengali text-center font-semibold">
            🤝 আমরা সবসময় আপনার সেবায় নিয়োজিত
          </p>
          <p className="text-green-700 font-bengali text-center text-sm mt-1">
            যেকোনো প্রয়োজনে দ্বিধা করবেন না, যোগাযোগ করুন
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
