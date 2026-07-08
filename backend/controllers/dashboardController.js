const Student = require('../models/Student');
const Contact = require('../models/Contact');
const User = require('../models/User');

// @desc    Get dashboard statistics (counts, charts data, recent activity)
// @route   GET /api/dashboard
// @access  Private
const getDashboardStats = async (req, res, next) => {
  try {
    // 1. Fetch counts
    const totalStudents = await Student.countDocuments();
    const totalInquiries = await Contact.countDocuments();
    const totalUsers = await User.countDocuments();

    // 2. Fetch distinct courses count
    const distinctCourses = await Student.distinct('course');
    const totalCourses = distinctCourses.length;

    // 3. Group students by course for charts
    const courseStats = await Student.aggregate([
      {
        $group: {
          _id: '$course',
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          name: '$_id',
          students: '$count',
          _id: 0,
        },
      },
      { $sort: { name: 1 } },
    ]);

    // 4. Construct recent activity feed
    const recentStudents = await Student.find()
      .sort({ createdAt: -1 })
      .limit(3)
      .select('name course createdAt');

    const recentInquiries = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(3)
      .select('name email createdAt');

    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(3)
      .select('name role createdAt');

    // Combine and format recent activities
    const activities = [];

    recentStudents.forEach(item => {
      activities.push({
        type: 'student_add',
        message: `New student profile registered: ${item.name} (${item.course})`,
        time: item.createdAt,
      });
    });

    recentInquiries.forEach(item => {
      activities.push({
        type: 'contact_message',
        message: `Received contact inquiry from ${item.name} (${item.email})`,
        time: item.createdAt,
      });
    });

    recentUsers.forEach(item => {
      activities.push({
        type: 'user_register',
        message: `New user signup: ${item.name} registered as ${item.role}`,
        time: item.createdAt,
      });
    });

    // Sort combined activities by time desc
    activities.sort((a, b) => b.time - a.time);
    const recentActivities = activities.slice(0, 5);

    res.status(200).json({
      success: true,
      stats: {
        totalStudents,
        totalCourses,
        totalInquiries,
        totalUsers,
      },
      courseStats,
      recentActivities,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
};
