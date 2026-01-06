const AcademicYear = require('../models/AcademicYear');

module.exports = async (req, res, next) => {
  try {
    const academicYear = req.body.academicYear || req.query.academicYear;

    if (!academicYear) return next();

    const year = await AcademicYear.findOne({ year: academicYear });

    if (year?.isLocked) {
      return res.status(403).json({
        success: false,
        message: 'This academic year is locked. No changes allowed.',
      });
    }

    next();
  } catch (err) {
    next(err);
  }
};
