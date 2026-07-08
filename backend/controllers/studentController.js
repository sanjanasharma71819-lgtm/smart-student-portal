const Student = require('../models/Student');
const helpers = require('../utils/helpers');

// @desc    Get all students (with search, filter, sorting, pagination, and CSV export)
// @route   GET /api/students
// @access  Private (Admin & Student)
const getStudents = async (req, res, next) => {
  try {
    const { search, course, minAge, maxAge, page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc', exportFormat } = req.query;

    const query = {};

    // 1. Live Search functionality
    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query.$or = [
        { name: searchRegex },
        { email: searchRegex },
        { phone: searchRegex },
        { course: searchRegex },
        { address: searchRegex },
      ];
    }

    // 2. Course filtering
    if (course) {
      query.course = course;
    }

    // 3. Age filtering
    if (minAge || maxAge) {
      query.age = {};
      if (minAge) query.age.$gte = Number(minAge);
      if (maxAge) query.age.$lte = Number(maxAge);
    }

    // Define sorting
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // 4. Export CSV handling
    if (exportFormat === 'csv') {
      const students = await Student.find(query).sort(sort);
      const csvContent = helpers.generateCSV(
        ['Name', 'Email', 'Phone', 'Course', 'Age', 'Address', 'Registration Date'],
        students,
        ['name', 'email', 'phone', 'course', 'age', 'address', 'createdAt']
      );
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=students.csv');
      return res.status(200).send(csvContent);
    }

    // 5. Standard pagination
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.max(1, parseInt(limit));
    const skip = (pageNum - 1) * limitNum;

    const total = await Student.countDocuments(query);
    const students = await Student.find(query)
      .sort(sort)
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      success: true,
      count: students.length,
      total,
      pages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      students,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single student by ID
// @route   GET /api/students/:id
// @access  Private (Admin & Student)
const getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student record not found',
      });
    }

    res.status(200).json({
      success: true,
      student,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new student record
// @route   POST /api/students
// @access  Private (Admin Only)
const createStudent = async (req, res, next) => {
  try {
    const { name, email, phone, course, age, address } = req.body;

    // Check email uniqueness
    const emailExists = await Student.findOne({ email });
    if (emailExists) {
      return res.status(400).json({
        success: false,
        message: 'A student with this email is already registered',
      });
    }

    const student = await Student.create({
      name,
      email,
      phone,
      course,
      age,
      address,
    });

    res.status(201).json({
      success: true,
      message: 'Student record created successfully',
      student,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a student record
// @route   PUT /api/students/:id
// @access  Private (Admin Only)
const updateStudent = async (req, res, next) => {
  try {
    const { name, email, phone, course, age, address } = req.body;

    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student record not found',
      });
    }

    // Check email uniqueness if email is changed
    if (email && email !== student.email) {
      const emailExists = await Student.findOne({ email });
      if (emailExists) {
        return res.status(400).json({
          success: false,
          message: 'A student with this email is already registered',
        });
      }
    }

    student.name = name || student.name;
    student.email = email || student.email;
    student.phone = phone || student.phone;
    student.course = course || student.course;
    student.age = age || student.age;
    student.address = address || student.address;

    const updatedStudent = await student.save();

    res.status(200).json({
      success: true,
      message: 'Student record updated successfully',
      student: updatedStudent,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a student record
// @route   DELETE /api/students/:id
// @access  Private (Admin Only)
const deleteStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student record not found',
      });
    }

    await Student.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Student record deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

const seedStudents = async (req, res, next) => {
  try {
    const dummyStudents = [
      {
        name: 'Ada Lovelace',
        email: 'ada.lovelace@smartportal.edu',
        phone: '1234567890',
        course: 'Computer Science & Engineering',
        age: 21,
        address: '10 Downing St, London, UK',
      },
      {
        name: 'Alan Turing',
        email: 'alan.turing@smartportal.edu',
        phone: '2345678901',
        course: 'Data Science & Analytics',
        age: 23,
        address: 'Bletchley Park, Milton Keynes, UK',
      },
      {
        name: 'Grace Hopper',
        email: 'grace.hopper@smartportal.edu',
        phone: '3456789012',
        course: 'Information Technology',
        age: 22,
        address: 'Arlington, Virginia, US',
      },
      {
        name: 'Nikola Tesla',
        email: 'nikola.tesla@smartportal.edu',
        phone: '4567890123',
        course: 'Electrical & Electronics',
        age: 24,
        address: 'Smiljan, Lika, Croatia',
      },
      {
        name: 'Marie Curie',
        email: 'marie.curie@smartportal.edu',
        phone: '5678901234',
        course: 'Data Science & Analytics',
        age: 25,
        address: 'Warsaw, Poland',
      },
    ];

    let seededCount = 0;
    for (const student of dummyStudents) {
      const exists = await Student.findOne({ email: student.email });
      if (!exists) {
        await Student.create(student);
        seededCount++;
      }
    }

    res.status(201).json({
      success: true,
      message: `System seeded successfully! Inserted ${seededCount} mock profiles.`,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  seedStudents,
};
