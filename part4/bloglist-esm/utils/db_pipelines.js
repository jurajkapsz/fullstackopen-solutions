export function blogWithUserPipeline(match) {
  const pipeline = [];

  if (match) {
    pipeline.push({ $match: match });
  }

  pipeline.push(
    {
      $lookup: {
        from: "users",
        localField: "user",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $unwind: {
        path: "$user",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $project: {
        title: 1,
        author: 1,
        url: 1,
        likes: 1,
        user: {
          $cond: [
            { $eq: [{ $type: "$user" }, "object"] },
            {
              _id: "$user._id",
              name: "$user.name",
              username: "$user.username",
            },
            null,
          ],
        },
      },
    },
  );

  return pipeline;
}

export function userWithBlogPipeline(match) {
  const pipeline = [];

  if (match) {
    pipeline.push({ $match: match });
  }

  pipeline.push(
    {
      $lookup: {
        from: "blogs",
        localField: "_id",
        foreignField: "user",
        pipeline: [
          {
            $project: {
              _id: 1,
              title: 1,
              author: 1,
              url: 1,
              likes: 1,
            },
          },
        ],
        as: "blogs",
      },
    },
    {
      $project: {
        _id: 1,
        name: 1,
        username: 1,
        blogs: 1,
      },
    },
  );

  return pipeline;
}
