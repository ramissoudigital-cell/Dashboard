import React from 'react';
import { Student } from '../types';
import { StudentCardSlider } from './StudentCardSlider';

interface CreditCardProps {
  student: Student;
  onEdit?: () => void;
  onDelete?: () => void;
  readOnly?: boolean;
}

export const CreditCard: React.FC<CreditCardProps> = ({ student, onEdit, onDelete, readOnly = false }) => {
  return (
    <StudentCardSlider
      student={student}
      onEdit={onEdit}
      onDelete={onDelete}
      readOnly={readOnly}
    />
  );
};
