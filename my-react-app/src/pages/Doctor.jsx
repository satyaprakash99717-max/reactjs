import React, { useState } from 'react'
import { Link } from "react-router";
import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Badge } from "../ui/badge";
import { mockDoctors } from "../data/mockData";
import { Search, Star, Clock, DollarSign } from "lucide-react";
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useDispatch } from 'react-redux';
import { setDoctorProfile } from '../Redux/slices/profileSlice';

const Doctor = () => {
    const [searchTerm, setSearchTerm] = useState("");
  const [specialtyFilter, setSpecialtyFilter] = useState("all");
  const dispatch = useDispatch();

  const specialties = [
    "all",
    ...Array.from(new Set(mockDoctors.map((d) => d.specialty))),
  ];

  const filteredDoctors = mockDoctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty =
      specialtyFilter === "all" || doctor.specialty === specialtyFilter;
    return matchesSearch && matchesSpecialty;
  });
  return (
   <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Find a Doctor</h1>
        <p className="text-gray-600">
          Browse our network of experienced healthcare professionals
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by name or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
          <SelectTrigger className="w-full md:w-[200px] ">
            <SelectValue placeholder="Specialty" />
          </SelectTrigger>
          <SelectContent >
            {specialties.map((specialty) => (
              <SelectItem key={specialty} value={specialty}>
                {specialty === "all" ? "All Specialties" : specialty}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-square relative bg-gray-100">
              <ImageWithFallback
                src={doctor.image}
                alt={doctor.name}
                className="w-full h-full object-cover"
              />
            </div>
            <CardContent className="pt-4">
              <h3 className="font-semibold text-lg mb-1">{doctor.name}</h3>
              <Badge variant="secondary" className="mb-3">
                {doctor.specialty}
              </Badge>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>{doctor.experience} years experience</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{doctor.rating} rating</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <DollarSign className="h-4 w-4" />
                  <span>${doctor.consultationFee} consultation fee</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full text-2xl bg-green-300 border-2 border-amber-400" 
              onClick={() => dispatch(setDoctorProfile(doctor))} >
                <Link to="/profiles">
                View Profile
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No doctors found matching your criteria
          </p>
        </div>
      )}
    </div>
  )
}

export default Doctor